export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

import { SITE_URL } from "@/lib/site";

/** WebPage + speakable markup: tells voice assistants / answer engines which text to read aloud or quote. */
export function PageLd({ path, name, description }: { path: string; name: string; description: string }) {
  return (
    <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": `${SITE_URL}${path}#webpage`, url: `${SITE_URL}${path}`, name, description, inLanguage: "en-IN", isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": `${SITE_URL}/#business` }, speakable: { "@type": "SpeakableSpecification", cssSelector: [".speakable"] } }} />
  );
}

export function FaqBlock({ faqs, title = "Quick answers" }: { faqs: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="mt-12">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <dl className="mt-4 space-y-4">{faqs.map((f) => <div key={f.q}><dt className="font-bold">{f.q}</dt><dd className="mt-1 text-muted-foreground">{f.a}</dd></div>)}</dl>
    </section>
  );
}
