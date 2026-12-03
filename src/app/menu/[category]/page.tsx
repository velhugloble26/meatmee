import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { FaqBlock, JsonLd, PageLd } from "@/components/json-ld";
import { CtaButtons, Crumbs, PopularSearches, SiteShell } from "@/components/site-shell";
import { keywordsFor } from "@/data/keywords";
import { PRODUCTS, formatPrice } from "@/data/products";
import { CATEGORY_PAGES, categoryBySlug, categoryFaqs } from "@/data/seo-content";
import { absoluteUrl, slugify } from "@/lib/site";

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => CATEGORY_PAGES.map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = categoryBySlug((await params).category);
  if (!c) return {};
  return {
    title: `${c.title} | MEATME`,
    description: c.description,
    keywords: keywordsFor([c.name.toLowerCase()], 15),
    alternates: { canonical: `/menu/${c.slug}` },
    openGraph: { title: c.title, description: c.description, type: "website" },
  };
}

export default async function CategoryPage({ params }: Props) {
  const c = categoryBySlug((await params).category);
  if (!c) notFound();
  const items = PRODUCTS.filter((p) => p.categories.includes(c.name));
  return (
    <SiteShell>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Menu", item: absoluteUrl("/menu") },
          { "@type": "ListItem", position: 3, name: c.name, item: absoluteUrl(`/menu/${c.slug}`) } ] },
        { "@context": "https://schema.org", "@type": "ItemList", name: c.title, itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: absoluteUrl(`/products/${p.id}`), name: p.name })) },
      ]} />
      <PageLd path={`/menu/${c.slug}`} name={c.title} description={c.description} />
      <Crumbs items={[{ name: "Menu", href: "/menu" }, { name: c.name }]} />
      <h1 className="mt-4 font-display text-4xl font-bold">{c.title}</h1>
      <p className="speakable mt-4 text-lg leading-8 text-muted-foreground">{c.intro}</p>
      <CtaButtons className="mt-6" message={`Hello MeatMe, I want to order from ${c.name}.`} />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <Link key={p.id} href={`/products/${p.id}`} className="group overflow-hidden rounded-lg border bg-card transition hover:border-gold/60">
            <Image src={p.image} alt={p.name} width={480} height={480} sizes="(min-width:1024px) 33vw, 50vw" className="product-photo w-full" />
            <div className="p-4"><h2 className="font-display text-lg font-bold">{p.name}</h2><p className="mt-1 text-sm text-muted-foreground">{p.weight} · <span className="text-gold">{formatPrice(p.price)}</span></p></div>
          </Link>
        ))}
      </div>
      <h2 className="mt-12 font-display text-2xl font-bold">Buying and cooking tips</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">{c.tips.map((t) => <li key={t}>{t}</li>)}</ul>
      <FaqBlock faqs={categoryFaqs(c.name, c.tips)} />
      <p className="mt-8 text-sm text-muted-foreground">Other categories: {CATEGORY_PAGES.filter((x) => x.slug !== c.slug).map((x, i, a) => <span key={x.slug}><Link className="text-gold hover:underline" href={`/menu/${x.slug}`}>{x.name}</Link>{i < a.length - 1 ? ", " : ""}</span>)}</p>
      <PopularSearches keywords={keywordsFor([slugify(c.name).replace(/-/g, " ")], 30)} />
    </SiteShell>
  );
}
