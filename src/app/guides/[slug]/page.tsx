import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd, PageLd } from "@/components/json-ld";
import { CtaButtons, Crumbs, SiteShell } from "@/components/site-shell";
import { GUIDES, guideBySlug } from "@/data/guides";
import { SITE, absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  if (!g) return {};
  return { title: `${g.title} | MEATME`, description: g.description, alternates: { canonical: `/guides/${g.slug}` },
    openGraph: { title: g.title, description: g.description, type: "article", publishedTime: g.date } };
}

export default async function GuidePage({ params }: Props) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  return (
    <SiteShell>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.description, datePublished: g.date, dateModified: g.date,
        author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name }, mainEntityOfPage: absoluteUrl(`/guides/${g.slug}`) }} />
      <PageLd path={`/guides/${g.slug}`} name={g.title} description={g.description} />
      <Crumbs items={[{ name: "Guides", href: "/guides" }, { name: g.title }]} />
      <article className="mt-4">
        <h1 className="font-display text-4xl font-bold">{g.title}</h1>
        <p className="speakable mt-4 text-lg text-muted-foreground">{g.description}</p>
        <nav aria-label="On this page" className="mt-6 rounded-lg border bg-card p-4 text-sm"><p className="font-bold">On this page</p><ul className="mt-2 list-disc space-y-1 pl-5">{g.sections.map((s) => <li key={s.h}><a className="text-gold hover:underline" href={`#${s.h.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{s.h}</a></li>)}</ul></nav>
        <p className="mt-4 text-sm text-muted-foreground">By MEATME · <time dateTime={g.date}>{g.date}</time></p>
        {g.sections.map((s) => (
          <section key={s.h} id={s.h.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="mt-8 scroll-mt-24"><h2 className="font-display text-2xl font-bold">{s.h}</h2>{s.p.map((t) => <p key={t} className="mt-3 leading-8 text-muted-foreground">{t}</p>)}</section>
        ))}
      </article>
      <div className="mt-10 rounded-lg border bg-card p-6"><p className="font-bold">Ready to order fresh?</p><CtaButtons className="mt-3" /></div>
      <p className="mt-8 text-sm text-muted-foreground">More guides: {GUIDES.filter((x) => x.slug !== g.slug).slice(0, 3).map((x, i) => <span key={x.slug}>{i > 0 && " · "}<Link className="text-gold hover:underline" href={`/guides/${x.slug}`}>{x.title}</Link></span>)}</p>
    </SiteShell>
  );
}
