import type { MetadataRoute } from "next";
import { COMPANY, PRODUCT_GROUPS } from "@/data/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = COMPANY.siteUrl;
  const staticRoutes = ["", "/kurumsal", "/urunler", "/teklif", "/iletisim"].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.85,
  }));

  const groupRoutes = PRODUCT_GROUPS.map((g) => ({
    url: `${base}/urunler/${g.slug}`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...groupRoutes];
}
