import type { MetadataRoute } from "next";
import { indexable, origin } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/api/" },
    sitemap: indexable ? origin + "/sitemap.xml" : undefined,
  };
}
