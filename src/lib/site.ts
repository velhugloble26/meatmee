// Set NEXT_PUBLIC_SITE_URL in your hosting env to the real domain (no trailing slash).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.meatme.in").replace(/\/$/, "");

export const SITE = {
  name: "MEATME",
  tagline: "Exceptional Meats, Delivered Fresh.",
  phone: "9312243735",
  phone2: "9599298979",
  waNumber: "919312243735",
  locality: "Noida Sector 150",
  city: "Noida",
  region: "Uttar Pradesh",
  country: "IN",
  deliveryRadiusKm: 3,
  hours: "Call or WhatsApp to confirm today's timings",
  // Fill these in to strengthen Local SEO / entity signals (only emitted in schema when set).
  sameAs: [] as string[],            // e.g. Google Business Profile, Instagram, Facebook, Justdial URLs
  geo: null as { lat: number; lng: number } | null, // exact shop coordinates
  hasMap: "" as string,              // Google Maps share link of the shop
  openingHours: [] as string[],      // e.g. ["Mo-Su 09:00-21:00"]
};

export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const waLink = (message?: string) =>
  `https://wa.me/${SITE.waNumber}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
