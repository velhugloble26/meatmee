import type { MetadataRoute } from "next";

import { GUIDES } from "@/data/guides";
import { PRODUCTS } from "@/data/products";
import { AREAS, CATEGORY_PAGES } from "@/data/seo-content";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const e = (path: string, priority: number, changeFrequency: "daily" | "weekly" | "monthly" = "weekly") => ({ url: absoluteUrl(path), lastModified: now, changeFrequency, priority });
  return [
    e("/", 1, "daily"), e("/menu", 0.9), e("/delivery", 0.8), e("/guides", 0.7), e("/faq", 0.7), e("/about", 0.5, "monthly"), e("/contact", 0.6, "monthly"),
    ...CATEGORY_PAGES.map((c) => e(`/menu/${c.slug}`, 0.9)),
    ...PRODUCTS.map((p) => e(`/products/${p.id}`, 0.8)),
    ...AREAS.map((a) => e(`/delivery/${a.slug}`, a.core ? 0.8 : 0.6)),
    ...GUIDES.map((g) => e(`/guides/${g.slug}`, 0.6, "monthly")),
  ];
}
