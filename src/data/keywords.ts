import { PRODUCTS } from "@/data/products";
import { AREAS } from "@/data/seo-content";

const clean = (s: string) => s.toLowerCase().replace(/\(.*?\)/g, "").replace(/\s+/g, " ").trim();

const PRODUCT_TERMS = PRODUCTS.map((p) => clean(p.name));
const GENERIC_TERMS = [
  "fresh chicken", "raw chicken", "chicken curry cut", "chicken breast", "chicken wings", "chicken legs",
  "chicken keema", "mutton", "fresh mutton", "mutton curry cut", "mutton keema", "kebab", "seekh kebab",
  "chicken tikka", "paneer tikka", "fish fingers", "frozen snacks", "ready to cook food", "ready to cook kebabs",
  "marinated chicken", "meat shop", "chicken shop", "mutton shop", "butcher shop", "fresh meat",
  "meat delivery", "chicken delivery", "mutton delivery", "non veg delivery", "online meat store",
];
const SUFFIXES = [
  "price", "price per kg", "rate today", "online", "order online", "buy online", "home delivery",
  "free home delivery", "near me", "in Noida", "in Noida Sector 150", "fresh", "hygienic", "best quality",
  "whatsapp order", "delivery near me", "shop near me", "online order noida", "today", "for party",
];
const AREA_FORMS = [
  (t: string, a: string) => `${t} in ${a}`,
  (t: string, a: string) => `${t} home delivery ${a}`,
  (t: string, a: string) => `buy ${t} ${a}`,
  (t: string, a: string) => `${t} near ${a}`,
];
const PREFIXES = ["best", "fresh", "buy", "order"];

function build(): string[] {
  const out = new Set<string>();
  const add = (k: string) => out.add(k.toLowerCase().replace(/\s+/g, " ").trim());
  const all = [...GENERIC_TERMS, ...PRODUCT_TERMS];

  all.forEach(add);
  for (const t of all) for (const s of SUFFIXES) add(`${t} ${s}`);
  for (const t of all) for (const p of PREFIXES) add(`${p} ${t} in noida`);
  // Interleave areas/forms so a cap never drops one locality entirely.
  for (const form of AREA_FORMS) {
    for (const a of AREAS) {
      for (const t of [...GENERIC_TERMS.slice(0, 20), ...PRODUCT_TERMS.slice(0, 12)]) add(form(t, a.name));
    }
  }
  return [...out];
}

/** Exactly 2,000 unique target keywords. */
export const KEYWORDS: string[] = build().slice(0, 2000);

/** A relevant subset for a page: keywords that contain any of the given needles. */
export function keywordsFor(needles: string[], limit = 30): string[] {
  const ns = needles.map((n) => n.toLowerCase());
  return KEYWORDS.filter((k) => ns.some((n) => k.includes(n))).slice(0, limit);
}
