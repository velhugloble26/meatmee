import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FaqBlock, JsonLd, PageLd } from "@/components/json-ld";
import { CtaButtons, Crumbs, PopularSearches, SiteShell } from "@/components/site-shell";
import { keywordsFor } from "@/data/keywords";
import { PRODUCTS, formatPrice, productWhatsAppMessage } from "@/data/products";
import { CATEGORY_PAGES, FAQS, productFaqs } from "@/data/seo-content";
import { SITE, absoluteUrl, slugify } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.id }));
const find = (slug: string) => PRODUCTS.find((p) => p.id === slug);
const core = (name: string) => name.toLowerCase().replace(/\(.*?\)/g, "").trim();

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  const title = `${p.name} (${p.weight}) – ${formatPrice(p.price)} | Order in Noida`;
  const description = `Buy ${p.name}, ${p.weight}, for ${formatPrice(p.price)} from MEATME. Fresh, hygienically packed, with free home delivery within 3 km of Noida Sector 150.`;
  return {
    title, description,
    keywords: keywordsFor([core(p.name)], 15),
    alternates: { canonical: `/products/${p.id}` },
    openGraph: { title, description, type: "website", images: [{ url: p.image.src, width: p.image.width, height: p.image.height }] },
  };
}

export default async function ProductPage({ params }: Props) {
  const p = find((await params).slug);
  if (!p) notFound();
  const cats = CATEGORY_PAGES.filter((c) => p.categories.includes(c.name));
  const related = PRODUCTS.filter((x) => x.id !== p.id && x.categories.some((c) => p.categories.includes(c))).slice(0, 4);
  return (
    <SiteShell>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Product", name: p.name, image: absoluteUrl(p.image.src), description: `${p.name}, ${p.weight}, from MEATME in ${SITE.locality}.`, sku: p.id, brand: { "@type": "Brand", name: SITE.name }, category: p.categories.join(", "),
          offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", url: absoluteUrl(`/products/${p.id}`), availability: "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition", priceValidUntil: `${new Date().getFullYear()}-12-31`,
            shippingDetails: { "@type": "OfferShippingDetails", shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "INR" }, shippingDestination: { "@type": "DefinedRegion", addressCountry: "IN", addressRegion: "UP" }, deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" } } }, seller: { "@type": "Organization", name: SITE.name } } },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: cats[0]?.name ?? "Menu", item: absoluteUrl(cats[0] ? `/menu/${cats[0].slug}` : "/menu") },
          { "@type": "ListItem", position: 3, name: p.name, item: absoluteUrl(`/products/${p.id}`) } ] },
      ]} />
      <PageLd path={`/products/${p.id}`} name={p.name} description={`${p.name}, ${p.weight}, ${formatPrice(p.price)} – MEATME Noida.`} />
      <Crumbs items={[{ name: cats[0]?.name ?? "Menu", href: cats[0] ? `/menu/${cats[0].slug}` : "/menu" }, { name: p.name }]} />
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <Image src={p.image} alt={`${p.name} – ${p.weight}`} width={720} height={720} priority sizes="(min-width:768px) 50vw, 100vw" className="product-photo w-full rounded-lg border" />
        <div>
          <h1 className="font-display text-4xl font-bold">{p.name}</h1>
          <p className="mt-3 text-2xl font-bold text-gold">{formatPrice(p.price)} <span className="text-base font-normal text-muted-foreground">/ {p.weight}</span></p>
          <p className="speakable mt-4 text-muted-foreground">{p.name} from MEATME in {SITE.locality}, {SITE.city}. Hygienically packed and delivered fresh. Free home delivery within {SITE.deliveryRadiusKm} km — call or WhatsApp to order and confirm availability.</p>
          <p className="mt-4 text-sm text-muted-foreground">Categories: {cats.map((c, i) => <span key={c.slug}><Link className="text-gold hover:underline" href={`/menu/${c.slug}`}>{c.name}</Link>{i < cats.length - 1 ? ", " : ""}</span>)}</p>
          <CtaButtons className="mt-6" message={productWhatsAppMessage(p)} />
        </div>
      </div>
      <h2 className="mt-12 font-display text-2xl font-bold">Tips for {p.name}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">{cats.flatMap((c) => c.tips).slice(0, 4).map((t) => <li key={t}>{t}</li>)}</ul>
      <FaqBlock faqs={productFaqs(p, cats.flatMap((c) => c.tips))} />
      <h2 className="mt-10 font-display text-2xl font-bold">Delivery</h2>
      <p className="mt-2 text-muted-foreground">{FAQS[0]?.a}</p>
      {related.length > 0 && (<><h2 className="mt-10 font-display text-2xl font-bold">You may also like</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">{related.map((r) => <li key={r.id}><Link href={`/products/${r.id}`} className="text-gold hover:underline">{r.name}</Link> <span className="text-sm text-muted-foreground">– {formatPrice(r.price)}</span></li>)}</ul></>)}
      <PopularSearches keywords={keywordsFor([core(p.name), slugify(core(p.name)).replace(/-/g, " ")], 30)} />
    </SiteShell>
  );
}
