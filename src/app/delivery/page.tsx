import type { Metadata } from "next";
import Link from "next/link";

import { Crumbs, SiteShell } from "@/components/site-shell";
import { AREAS } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Fresh Meat Home Delivery in Noida Sector 150 & Nearby | MEATME",
  description: "Free home delivery of fresh chicken, mutton and ready-to-cook kebabs within 3 km of Noida Sector 150. See nearby areas we serve.",
  alternates: { canonical: "/delivery" },
};

export default function DeliveryIndex() {
  return (
    <SiteShell>
      <Crumbs items={[{ name: "Delivery areas" }]} />
      <h1 className="mt-4 font-display text-4xl font-bold">Home delivery in Noida Sector 150 & nearby</h1>
      <p className="mt-3 text-muted-foreground">Free delivery within a 3 km radius of Noida Sector 150. For other nearby areas, call or WhatsApp us to confirm availability.</p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {AREAS.map((a) => <li key={a.slug}><Link href={`/delivery/${a.slug}`} className="block rounded-lg border bg-card p-4 hover:border-gold/60">{a.name}</Link></li>)}
      </ul>
    </SiteShell>
  );
}
