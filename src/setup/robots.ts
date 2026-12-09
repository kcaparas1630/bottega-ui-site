import type { MetadataRoute } from "next";
import { siteAddress } from "@/shared/site-map";

export function robots(origin = siteAddress): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${origin}/sitemap.xml`,
  };
}
