import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { languages, origin, pages } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!origin) return [];
  return pages.flatMap(path => {
    const urls = languages(path);
    return routing.locales.map(locale => ({
      url: urls[locale],
      alternates: { languages: urls },
    }));
  });
}
