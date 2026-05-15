import type { MetadataRoute } from "next";
import { industries, site } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/reputation-check",
    "/dashboard",
    "/branchen",
    "/multi-location",
    "/pakete",
    "/enterprise",
    "/methode",
    "/reports",
    "/about",
    "/kontakt",
    "/funktionen",
    ...industries.map((item) => item.href)
  ];

  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date("2026-05-15")
  }));
}
