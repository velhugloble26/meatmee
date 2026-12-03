import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FaqBlock, JsonLd, PageLd } from "@/components/json-ld";
import { CtaButtons, Crumbs, PopularSearches, SiteShell } from "@/components/site-shell";
import { keywordsFor } from "@/data/keywords";
import { PRODUCTS, formatPrice } from "@/data/products";
import { AREAS, CATEGORY_PAGES, areaBySlug, areaFaqs } from "@/data/seo-content";
import { SITE, absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ area: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => AREAS.map((a) => ({ area: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = areaBySlug((await params).area);
  if (!a) return {};
  const title = `Fresh Chicken & Mutton Delivery in ${a.name} | MEATME`;
  const description = a.core
    ? `Order fresh chicken, mutton and ready-to-cook kebabs in ${a.name} with free home delivery from MEATME. Call or WhatsApp to order.`
    : `Order fresh chicken, mutton and kebabs from MEATME for ${a.name}. Call or WhatsApp to confirm delivery availability to your address.`;
  return { title, description, keywords: keywordsFor([a.name.toLowerCase()], 15), alternates: { canonical: `/delivery/${a.slug}` }, openGraph: { title, description, type: "website" } };
}

export default async function AreaPage({ params }: Props) {
  const a = areaBySlug((await params).area);
  if (!a) notFound();
  return (
    <SiteShell>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Delivery", item: absoluteUrl("/delivery") },
        { "@type": "ListItem", position: 3, name: a.name, item: absoluteUrl(`/delivery/${a.slug}`) } ] }} />
      <PageLd path={`/delivery/${a.slug}`} name={`Fresh meat delivery in ${a.name}`} description={`MEATME fresh chicken and mutton delivery for ${a.name}.`} />
      <Crumbs items={[{ name: "Delivery", href: "/delivery" }, { name: a.name }]} />
      <h1 className="mt-4 font-display text-4xl font-bold">Fresh meat delivery in {a.name}</h1>
      <p className="speakable mt-4 text-lg leading-8 text-muted-foreground">
        {a.core
          ? `MEATME delivers fresh chicken, mutton and ready-to-cook favourites to ${a.name} free of charge, as it falls within our ${SITE.deliveryRadiusKm} km delivery radius of ${SITE.locality}.`
          : `MEATME is based in ${SITE.locality}. Free home delivery covers a ${SITE.deliveryRadiusKm} km radius around us; for ${a.name}, please call or WhatsApp with your address and we will confirm whether we can deliver and when.`}
      </p>
      <CtaButtons className="mt-6" message={`Hello MeatMe, I am in ${a.name}. I want to place an order.`} />
      <h2 className="mt-10 font-display text-2xl font-bold">What you can order</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">{CATEGORY_PAGES.map((c) => <li key={c.slug}><Link href={`/menu/${c.slug}`} className="text-gold hover:underline">{c.name}</Link></li>)}</ul>
      <h2 className="mt-10 font-display text-2xl font-bold">Popular picks</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">{PRODUCTS.slice(0, 8).map((p) => <li key={p.id}><Link href={`/products/${p.id}`} className="text-gold hover:underline">{p.name}</Link> <span className="text-sm text-muted-foreground">– {formatPrice(p.price)} / {p.weight}</span></li>)}</ul>
      <FaqBlock faqs={areaFaqs(a.name, a.core)} />
      <PopularSearches keywords={keywordsFor([a.name.toLowerCase()], 30)} />
    </SiteShell>
  );
}
