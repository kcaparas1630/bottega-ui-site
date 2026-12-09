import type { MetadataRoute } from "next";
import { sitePages, siteAddress } from "@/shared/site-map";

export function sitemap(origin = siteAddress): MetadataRoute.Sitemap {
  const paths = new Set(
    sitePages.map((page) => page.href).filter((href) => href.startsWith("/")),
  );

  return [...paths].map((path) => ({
    url: path === "/" ? origin : `${origin}${path}`,
  }));
}
