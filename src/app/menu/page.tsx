import type { Metadata } from "next";
import Link from "next/link";

import { Crumbs, SiteShell } from "@/components/site-shell";
import { CATEGORY_PAGES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Menu – Fresh Chicken, Mutton, Kebabs & Tikka | MEATME Noida",
  description: "Browse the full MEATME menu: fresh chicken, mutton, ready-to-cook kebabs, tikka, fish and vegetarian specials. Home delivery in Noida Sector 150.",
  alternates: { canonical: "/menu" },
};

export default function MenuIndex() {
  return (
    <SiteShell>
      <Crumbs items={[{ name: "Menu" }]} />
      <h1 className="mt-4 font-display text-4xl font-bold">MEATME Menu</h1>
      <p className="mt-3 text-muted-foreground">Fresh and ready-to-cook favourites, delivered in Noida Sector 150.</p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {CATEGORY_PAGES.map((c) => (
          <li key={c.slug} className="rounded-lg border bg-card p-5"><Link href={`/menu/${c.slug}`} className="font-display text-xl font-bold text-gold">{c.name}</Link><p className="mt-2 text-sm text-muted-foreground">{c.intro}</p></li>
        ))}
      </ul>
    </SiteShell>
  );
}
