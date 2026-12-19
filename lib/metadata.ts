import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { brand, indexable, languages, origin, type SitePath } from "./site";

export async function pageMetadata(locale: string, path: SitePath): Promise<Metadata> {
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "Legal" });
  const key = path === "/terms" ? "terms" : path === "/privacy" ? "privacy" : "home";
  const title = t(key) + " | " + brand;
  const description = t(key + "Description");
  const url = origin ? origin + "/" + locale + path : undefined;
  const images = origin ? [{ url: origin + "/share.png", width: 1200, height: 630, alt: brand }] : [];
  return {
    title, description, applicationName: brand,
    robots: { index: indexable, follow: indexable },
    alternates: origin ? { canonical: url, languages: languages(path) } : undefined,
    openGraph: { type: "website", title, description, url, siteName: brand, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
