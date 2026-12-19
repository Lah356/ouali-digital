import { routing } from "@/i18n/routing";

export const brand = "Ouali Digital Solutions";
export const phone = "+212698939994";
export const whatsapp = "https://wa.me/" + phone.slice(1);
export const pages = ["", "/privacy", "/terms"] as const;
export type SitePath = (typeof pages)[number];

const configured = process.env.SITE_URL?.trim() ||
  (process.env.NODE_ENV === "development" ? "http://127.0.0.1:" + (process.env.PORT || "3000") : undefined);
export const origin = configured ? new URL(configured).origin : undefined;
export const indexable = Boolean(process.env.NODE_ENV === "production" && origin?.startsWith("https://") && process.env.VERCEL_ENV !== "preview");

export function languages(path: SitePath) {
  const urls: Record<string, string> = {};
  if (!origin) return urls;
  for (const locale of routing.locales) urls[locale] = origin + "/" + locale + path;
  urls["x-default"] = urls[routing.defaultLocale];
  return urls;
}
