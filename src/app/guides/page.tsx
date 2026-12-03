import type { Metadata } from "next";
import Link from "next/link";

import { Crumbs, SiteShell } from "@/components/site-shell";
import { GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "Meat Guides: Buying, Storing & Cooking Chicken and Mutton | MEATME",
  description: "Practical guides on choosing fresh chicken, cuts, storing raw meat safely, cooking mutton and kebabs and tikka at home.",
  alternates: { canonical: "/guides" },
};

export default function GuidesIndex() {
  return (
    <SiteShell>
      <Crumbs items={[{ name: "Guides" }]} />
      <h1 className="mt-4 font-display text-4xl font-bold">Meat guides & cooking tips</h1>
      <ul className="mt-8 space-y-4">
        {GUIDES.map((g) => <li key={g.slug} className="rounded-lg border bg-card p-5"><Link href={`/guides/${g.slug}`} className="font-display text-xl font-bold text-gold">{g.title}</Link><p className="mt-2 text-sm text-muted-foreground">{g.description}</p></li>)}
      </ul>
    </SiteShell>
  );
}
