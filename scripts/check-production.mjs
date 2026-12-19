import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { createServer } from "node:http";
import { once } from "node:events";
import next from "next";

// Never send mail during a release check, even if .env.local is configured.
process.env.RESEND_API_KEY = "";
const app = next({ dev: false, hostname: "127.0.0.1" });
await app.prepare();
const server = createServer(app.getRequestHandler());
server.listen(0, "127.0.0.1");
await once(server, "listening");
const base = "http://127.0.0.1:" + server.address().port;

async function get(path, status = 200) {
  const res = await fetch(base + path, { signal: AbortSignal.timeout(20000) });
  assert.equal(res.status, status, path);
  return res;
}

try {
  const locales = (await readdir("messages")).filter(f => f.endsWith(".json")).map(f => f.slice(0, -5));
  const titles = new Set();
  const urls = new Set();
  const assets = new Set();
  const xml = await (await get("/sitemap.xml")).text();
  const robots = await (await get("/robots.txt")).text();
  assert.match(robots, /Disallow: \/api\//);
  const root = await get("/");
  assert.ok(locales.includes(new URL(root.url).pathname.slice(1)));

  for (const locale of locales) {
    const copy = JSON.parse(await readFile("messages/" + locale + ".json", "utf8"));
    for (const suffix of ["", "/privacy", "/terms"]) {
      const path = "/" + locale + suffix;
      const res = await get(path);
      assert.equal(res.headers.get("x-content-type-options"), "nosniff");
      const html = await res.text();
      assert.ok(html.includes('lang="' + locale + '"'), path);
      assert.ok(html.includes('dir="' + (locale === "ar" ? "rtl" : "ltr") + '"'), path);
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      assert.ok(title && !titles.has(title), path);
      titles.add(title);
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      if (canonical) {
        assert.equal(new URL(canonical).pathname, path);
        assert.ok(xml.includes("<loc>" + canonical + "</loc>"), path);
        assert.equal((html.match(/hreflang=/gi) ?? []).length, locales.length + 1);
        assert.ok(html.includes('property="og:image"') && html.includes('name="twitter:card"'), path);
        urls.add(canonical);
      } else {
        assert.match(html, /noindex/);
      }
      if (suffix) continue;
      assert.ok(html.includes('href="' + path + '/privacy"') && html.includes('href="' + path + '/terms"'), path);
      assert.ok(html.includes('name="consent"') && html.includes('application/ld+json'), path);
      assert.equal((html.match(/<summary\b/g) ?? []).length, 5, path);
      assert.ok(html.includes("https://wa.me/212698939994?text=" + encodeURIComponent(copy.Agency.message).replaceAll("'", "&#x27;")), path);
      for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
        assert.ok(html.includes('id="' + id + '"'), path + "#" + id);
      }
      for (const [, src] of html.matchAll(/<img [^>]*?src="([^"]+)"/g)) {
        const url = new URL(src.replaceAll("&amp;", "&"), base);
        assets.add(url.searchParams.get("url") ?? url.pathname);
      }
    }
  }
  assert.equal((xml.match(/<loc>/g) ?? []).length, urls.size);
  assert.ok(assets.size >= 7);
  for (const path of [...assets, "/share.png", "/favicon.ico"]) {
    const res = await get(path);
    assert.match(res.headers.get("content-type"), /^image\//);
    assert.ok((await res.arrayBuffer()).byteLength > 0);
  }
  await get("/en/unknown-page", 404);
  await get("/api/contact", 405);
  const sample = {
    name: "QA", email: "test@example.org", phone: "", budget: "",
    service: "Contact.other", message: "Local test only", consent: true,
  };
  for (const [changes, expected] of [
    [{ consent: false }, 400], [{ website: "spam" }, 400],
    [{ email: "bad" }, 400], [{ message: "short" }, 400],
    [{ service: "unknown" }, 400], [{}, 503],
  ]) {
    const response = await fetch(base + "/api/contact", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...sample, ...changes }),
    });
    assert.equal(response.status, expected);
    assert.equal((await response.json()).sent, false);
  }
  console.log("Passed:", titles.size, "pages,", urls.size, "canonical URLs,", assets.size + 2, "images and contact checks.");
} finally {
  server.close();
  server.closeAllConnections();
  await app.close();
}
