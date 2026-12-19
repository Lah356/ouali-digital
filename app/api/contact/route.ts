import { createHash } from "node:crypto";
import { budgetValues, services } from "@/lib/contact";
import messages from "@/messages/en.json";

const serviceNames = new Map([
  ...Object.entries(messages.Services.items).map(
    ([key, item]) => ["Services.items." + key + ".title", item.title] as const
  ),
  ["Contact.other", messages.Contact.other] as const,
]);

// Per-process backstop. Never use untrusted forwarding headers as client IDs.
let resetAt = 0;
let attempts = 0;
const senders = new Map<string, number>();

function limited(email: string) {
  if (Date.now() >= resetAt) {
    resetAt = Date.now() + 60_000;
    attempts = 0;
    senders.clear();
  }
  const key = email.toLowerCase();
  const count = senders.get(key) ?? 0;
  if (count >= 3 || attempts >= 20) return true;
  senders.set(key, count + 1);
  attempts++;
  return false;
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let size = 0;
  let body = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 32768) {
      await reader.cancel();
      return null;
    }
    body += decoder.decode(value, { stream: true });
  }
  return JSON.parse(body + decoder.decode());
}

function failure(status: number) {
  return Response.json({ sent: false }, { status });
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return failure(415);
  }
  if (request.headers.get("sec-fetch-site") === "cross-site") return failure(403);

  const data = await readBody(request).catch(() => null);
  if (!data || data.website || data.consent !== true) return failure(400);
  const fields = ["name", "email", "phone", "service", "budget", "message"];
  if (!fields.every((key) => typeof data[key] === "string")) return failure(400);
  const [name, email, phone, service, budget, message] = fields.map(
    (key) => data[key].trim() as string
  );
  if (
    !name || name.length > 100 || /[\r\n]/.test(name) ||
    email.length > 254 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email) ||
    (phone && !/^[+\d ().-]{1,30}$/.test(phone)) ||
    !services.includes(service) || (budget && !budgetValues.includes(budget)) ||
    message.length < 10 || message.length > 5000
  ) return failure(400);

  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  if (!key || !from || !to) return failure(503);
  if (limited(email)) return failure(429);

  const body = JSON.stringify({
    from,
    to: [to],
    reply_to: email,
    subject: "ODS | " + serviceNames.get(service),
    text: [
      "Name: " + name,
      "Email: " + email,
      "Phone: " + (phone || "—"),
      "Budget: " + (budget || "—"),
      "",
      message,
    ].join("\n"),
  });
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        "Idempotency-Key": createHash("sha256").update(body).digest("hex"),
      },
      body,
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok || !(await response.json()).id) return failure(502);
    return Response.json({ sent: true });
  } catch {
    return failure(502);
  }
}
