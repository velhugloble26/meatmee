import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { JsonLd } from "@/components/json-ld";
import { AREAS, CATEGORY_PAGES } from "@/data/seo-content";
import { SITE, SITE_URL, absoluteUrl } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  openGraph: { siteName: SITE.name, locale: "en_IN", type: "website" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  title: "MEATME | Fresh Meat Delivery in Noida Sector 150",
  description:
    "Order premium fresh chicken, mutton and ready-to-cook favourites from MEATME with free delivery within 3 km of Noida Sector 150.",
  authors: [{ name: "MEATME" }],
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png" }], apple: "/apple-icon.png" },
  formatDetection: { telephone: true },
  category: "food",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[
          {
            "@context": "https://schema.org", "@type": ["LocalBusiness", "FoodEstablishment"], "@id": absoluteUrl("/#business"), name: SITE.name, slogan: SITE.tagline,
            url: SITE_URL, telephone: [`+91${SITE.phone}`, `+91${SITE.phone2}`], priceRange: "₹₹", image: absoluteUrl("/logo.png"), logo: absoluteUrl("/logo.png"),
            address: { "@type": "PostalAddress", streetAddress: SITE.locality, addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country },
            areaServed: AREAS.map((a) => ({ "@type": "Place", name: a.name })),
            description: "Fresh chicken, mutton and ready-to-cook kebabs with free home delivery in Noida Sector 150.",
            knowsAbout: ["fresh chicken", "mutton", "seekh kebab", "chicken tikka", "paneer tikka", "ready-to-cook food", "meat home delivery"],
            makesOffer: { "@type": "Offer", name: "Free home delivery within 3 km of Noida Sector 150", price: 0, priceCurrency: "INR" },
            hasOfferCatalog: { "@type": "OfferCatalog", name: "MEATME menu", itemListElement: CATEGORY_PAGES.map((c) => ({ "@type": "OfferCatalog", name: c.name, url: absoluteUrl(`/menu/${c.slug}`) })) },
            ...(SITE.geo ? { geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng } } : {}),
            ...(SITE.hasMap ? { hasMap: SITE.hasMap } : {}),
            ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
            ...(SITE.openingHours.length ? { openingHours: SITE.openingHours } : {}),
          },
          { "@context": "https://schema.org", "@type": "WebSite", "@id": absoluteUrl("/#website"), name: SITE.name, url: SITE_URL, inLanguage: "en-IN", publisher: { "@id": absoluteUrl("/#business") } },
        ]} />
        {children}
      </body>
    </html>
  );
}
