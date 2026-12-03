import type { Metadata } from "next";

import { CtaButtons, Crumbs, SiteShell } from "@/components/site-shell";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About MEATME – Fresh Meat Delivery in Noida Sector 150",
  description: "MEATME delivers premium, hygienically processed chicken, mutton and ready-to-cook favourites to homes in Noida Sector 150.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <SiteShell>
      <Crumbs items={[{ name: "About" }]} />
      <h1 className="mt-4 font-display text-4xl font-bold">About MEATME</h1>
      <p className="mt-4 text-lg leading-8 text-muted-foreground">At MEATME, we believe in delivering exceptional quality meats with freshness, hygiene and convenience. From premium chicken and mutton cuts to delicious ready-to-cook options, we make ordering fresh meat simple for your family.</p>
      <p className="mt-4 leading-8 text-muted-foreground">We are based in {SITE.locality}, {SITE.city} and offer free home delivery within {SITE.deliveryRadiusKm} km. Order by phone or WhatsApp.</p>
      <CtaButtons className="mt-8" />
    </SiteShell>
  );
}
