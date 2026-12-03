import { GUIDES } from "@/data/guides";
import { PRODUCTS, formatPrice } from "@/data/products";
import { AREAS, CATEGORY_PAGES, FAQS } from "@/data/seo-content";
import { SITE, absoluteUrl } from "@/lib/site";

const header = () => `# ${SITE.name}

> ${SITE.name} is a fresh meat and ready-to-cook food seller in ${SITE.locality}, ${SITE.city}, ${SITE.region}, India. Fresh chicken, mutton, kebabs, tikka, fish fingers and vegetarian specials. Free home delivery within ${SITE.deliveryRadiusKm} km. Order by phone (${SITE.phone}, ${SITE.phone2}) or WhatsApp.
`;

export function llmsTxt(): string {
  return `${header()}
## Main pages
- [Home](${absoluteUrl("/")}): menu, cart and ordering
- [Menu](${absoluteUrl("/menu")}): all categories
- [Delivery areas](${absoluteUrl("/delivery")}): where we deliver
- [FAQ](${absoluteUrl("/faq")}): ordering, delivery, storage
- [Contact](${absoluteUrl("/contact")}): phone and WhatsApp
- [About](${absoluteUrl("/about")})

## Categories
${CATEGORY_PAGES.map((c) => `- [${c.name}](${absoluteUrl(`/menu/${c.slug}`)}): ${c.description}`).join("\n")}

## Products
${PRODUCTS.map((p) => `- [${p.name}](${absoluteUrl(`/products/${p.id}`)}): ${p.weight}, ${formatPrice(p.price)}`).join("\n")}

## Guides
${GUIDES.map((g) => `- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.description}`).join("\n")}

## Optional
- [Full content for LLMs](${absoluteUrl("/llms-full.txt")})
- [Product catalogue (JSON)](${absoluteUrl("/catalog.json")})
- [Sitemap](${absoluteUrl("/sitemap.xml")}) · [Text sitemap](${absoluteUrl("/sitemap.txt")})
`;
}

export function llmsFullTxt(): string {
  return `${header()}
## Facts
- Location: ${SITE.locality}, ${SITE.region}, India
- Free home delivery within ${SITE.deliveryRadiusKm} km of ${SITE.locality}; outside that, call to confirm
- Phone: ${SITE.phone}, ${SITE.phone2}
- Hours: ${SITE.hours}

## Product catalogue (prices in INR)
${PRODUCTS.map((p) => `- ${p.name} | ${p.weight} | ${formatPrice(p.price)} | ${p.categories.join(", ")} | ${absoluteUrl(`/products/${p.id}`)}`).join("\n")}

## Delivery areas
${AREAS.map((a) => `- ${a.name}: ${a.core ? "free delivery" : "call to confirm"}`).join("\n")}

## FAQ
${FAQS.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}

## Guides
${GUIDES.map((g) => `### ${g.title}\n${g.sections.map((s) => `${s.h}: ${s.p.join(" ")}`).join("\n")}`).join("\n\n")}
`;
}
