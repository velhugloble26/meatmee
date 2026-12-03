import { PRODUCTS } from "@/data/products";
import { SITE, SITE_URL, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Google Merchant Center product feed (RSS 2.0 + g: namespace). Submit this URL as a scheduled fetch.
export function GET() {
  const items = PRODUCTS.map((p) => `    <item>
      <g:id>${p.id}</g:id>
      <title>${esc(p.name)} (${esc(p.weight)})</title>
      <description>${esc(`${p.name}, ${p.weight}, fresh from ${SITE.name}, ${SITE.locality}.`)}</description>
      <link>${absoluteUrl(`/products/${p.id}`)}</link>
      <g:image_link>${absoluteUrl(p.image.src)}</g:image_link>
      <g:availability>in_stock</g:availability>
      <g:price>${p.price.toFixed(2)} INR</g:price>
      <g:condition>new</g:condition>
      <g:brand>${SITE.name}</g:brand>
      <g:identifier_exists>no</g:identifier_exists>
      <g:product_type>${esc(p.categories.join(" > "))}</g:product_type>
    </item>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${SITE.name}</title>
    <link>${SITE_URL}</link>
    <description>${SITE.tagline}</description>
${items}
  </channel>
</rss>
`, { headers: { "content-type": "application/xml; charset=utf-8" } });
}
