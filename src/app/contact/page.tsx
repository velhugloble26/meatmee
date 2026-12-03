import type { Metadata } from "next";

import { CtaButtons, Crumbs, SiteShell } from "@/components/site-shell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact MEATME – Call or WhatsApp to Order in Noida",
  description: "Call 9312243735 or 9599298979, or WhatsApp MEATME to order fresh chicken, mutton and kebabs in Noida Sector 150.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <SiteShell>
      <Crumbs items={[{ name: "Contact" }]} />
      <h1 className="mt-4 font-display text-4xl font-bold">Contact MEATME</h1>
      <ul className="mt-6 space-y-3 text-lg text-muted-foreground">
        <li>Phone: <a className="text-gold" href={`tel:${SITE.phone}`}>{SITE.phone}</a> · <a className="text-gold" href={`tel:${SITE.phone2}`}>{SITE.phone2}</a></li>
        <li>Location: {SITE.locality}, {SITE.region}</li>
        <li>Delivery: free within {SITE.deliveryRadiusKm} km</li>
        <li>Hours: {SITE.hours}</li>
      </ul>
      <CtaButtons className="mt-8" message="Hello MeatMe, I want to place an order." />
    </SiteShell>
  );
}
