import type { Metadata } from "next";

import { JsonLd, PageLd } from "@/components/json-ld";
import { CtaButtons, Crumbs, SiteShell } from "@/components/site-shell";
import { FAQS } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "FAQ – Delivery, Ordering & Storage | MEATME Noida",
  description: "Answers about MEATME delivery areas, ordering on WhatsApp, products, prices, hours and storing fresh meat.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <SiteShell>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageLd path="/faq" name="MEATME FAQ" description="Delivery, ordering and storage answers." />
      <Crumbs items={[{ name: "FAQ" }]} />
      <h1 className="mt-4 font-display text-4xl font-bold">Frequently asked questions</h1>
      <dl className="mt-8 space-y-6">{FAQS.map((f) => <div key={f.q}><dt className="font-display text-xl font-bold">{f.q}</dt><dd className="speakable mt-2 text-muted-foreground">{f.a}</dd></div>)}</dl>
      <CtaButtons className="mt-10" />
    </SiteShell>
  );
}
