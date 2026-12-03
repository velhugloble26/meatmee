import { GUIDES } from "@/data/guides";
import { PRODUCTS } from "@/data/products";
import { AREAS, CATEGORY_PAGES } from "@/data/seo-content";

/** Every public path on the site – single source for sitemap.xml and sitemap.txt. */
export function allPaths(): string[] {
  return [
    "/", "/menu", "/delivery", "/guides", "/faq", "/about", "/contact",
    ...CATEGORY_PAGES.map((c) => `/menu/${c.slug}`),
    ...PRODUCTS.map((p) => `/products/${p.id}`),
    ...AREAS.map((a) => `/delivery/${a.slug}`),
    ...GUIDES.map((g) => `/guides/${g.slug}`),
  ];
}
