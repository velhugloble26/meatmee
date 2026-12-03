import { PRODUCT_CATEGORIES, type CatalogCategory } from "@/data/products";
import { slugify } from "@/lib/site";

export type CategoryPage = {
  slug: string;
  name: CatalogCategory;
  title: string;
  description: string;
  intro: string;
  tips: string[];
};

const base: Record<CatalogCategory, Omit<CategoryPage, "slug" | "name">> = {
  "Fresh Chicken": {
    title: "Fresh Chicken Online in Noida Sector 150",
    description: "Buy fresh raw chicken, curry cut, breast, thigh, wings, legs and keema from MEATME with free home delivery within 3 km of Noida Sector 150.",
    intro: "From everyday curry cut to boneless breast and thigh, wings, drumsticks and keema — our fresh chicken range is cut, cleaned and packed hygienically and delivered to your door in Noida Sector 150.",
    tips: [
      "Choose curry cut for gravies, breast for grills and stir-fries, thigh for juicy tikkas, and wings or drumsticks for roasting and frying.",
      "Keep raw chicken at 0–4 °C and cook within a day of delivery, or freeze it promptly.",
      "Cook chicken until the thickest part reaches 74 °C (165 °F) and the juices run clear.",
    ],
  },
  Mutton: {
    title: "Fresh Mutton & Mutton Kebabs Online in Noida Sector 150",
    description: "Order raw assorted mutton plus ready-to-cook mutton seekh, galouti and kakori from MEATME. Free home delivery within 3 km of Noida Sector 150.",
    intro: "Our mutton range covers raw assorted mutton for curries and biryani, plus ready-to-cook mutton seekh, galouti and kakori kebabs for quick, restaurant-style meals at home.",
    tips: [
      "Assorted mutton suits slow-cooked curries, biryani and yakhni; cook low and slow for tender meat.",
      "Galouti and kakori kebabs are very soft — cook them on a lightly oiled tawa on medium heat and avoid pressing them.",
      "Store raw mutton in the coldest part of the fridge and use within a day, or freeze.",
    ],
  },
  "Ready to Cook": {
    title: "Ready-to-Cook Kebabs, Tikka & Snacks in Noida Sector 150",
    description: "Marinated tikkas, seekh kebabs, nuggets, lollipops, spring rolls and more — ready-to-cook from MEATME with home delivery in Noida Sector 150.",
    intro: "Skip the prep: our marinated tikkas, seekh kebabs, galoti, lollipops, nuggets, salami and spring rolls are ready to cook in minutes for family dinners, parties and weekend snacking.",
    tips: [
      "Tikkas and kebabs cook well in an oven, air fryer, tandoor or on a hot grill pan.",
      "Nuggets, spring rolls and fish fingers can be shallow-fried or air-fried until golden.",
      "Always cook until piping hot all the way through, and do not refreeze once thawed.",
    ],
  },
  Fish: {
    title: "Fish Fingers & Fish Snacks in Noida Sector 150",
    description: "Order crispy fish fingers from MEATME — ready to cook, delivered in Noida Sector 150. Call or WhatsApp to place your order.",
    intro: "Our fish finger pack is a quick, kid-friendly snack that fries or air-fries to a crisp golden finish in minutes.",
    tips: [
      "Air-fry or shallow-fry straight from the fridge or freezer as per pack instructions.",
      "Serve with mint chutney, tartare sauce or in a burger bun.",
    ],
  },
  "Vegetarian Specials": {
    title: "Marinated Paneer & Mushroom Tikka in Noida Sector 150",
    description: "Marinated paneer tikka and mushroom tikka from MEATME — vegetarian ready-to-cook favourites with home delivery in Noida Sector 150.",
    intro: "Not everyone at the table eats meat. Our marinated paneer tikka and mushroom tikka are ready to grill, bake or air-fry for a flavourful vegetarian starter.",
    tips: [
      "Grill on a hot pan or in an oven until lightly charred at the edges.",
      "Squeeze lemon and sprinkle chaat masala just before serving.",
    ],
  },
};

export const CATEGORY_PAGES: CategoryPage[] = PRODUCT_CATEGORIES.filter(
  (c): c is CatalogCategory => c !== "All Products",
).map((name) => ({ slug: slugify(name), name, ...base[name] }));

export const categoryBySlug = (slug: string) => CATEGORY_PAGES.find((c) => c.slug === slug);

/** Nearby localities. Delivery is free within 3 km of Sector 150; others: call to confirm. */
export const AREAS = [
  "Noida Sector 150", "Sector 149", "Sector 151", "Sector 148", "Sector 147", "Sector 146", "Sector 145",
  "Sector 144", "Sector 143", "Sector 142", "Sector 137", "Sector 135", "Sector 134", "Sector 128",
  "Sector 132", "Sector 168", "Sector 152", "Noida Expressway", "Greater Noida", "Noida Sector 75",
  "Sector 100", "Sector 119",
].map((name) => ({ slug: slugify(name), name, core: ["Noida Sector 150", "Sector 149", "Sector 151", "Sector 148", "Sector 147", "Sector 152"].includes(name) }));

export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug);

export const FAQS: { q: string; a: string }[] = [
  { q: "Where does MEATME deliver?", a: "MEATME offers free home delivery within a 3 km radius of Noida Sector 150. For nearby sectors outside that radius, call or WhatsApp us to confirm availability." },
  { q: "How do I place an order?", a: "Add items to your basket on the website and send the order on WhatsApp, or simply call 9312243735 / 9599298979. We confirm availability and delivery time with you." },
  { q: "Is the delivery really free?", a: "Yes. Home delivery is free within 3 km of Noida Sector 150." },
  { q: "What products does MEATME sell?", a: "Fresh chicken (curry cut, whole leg, drumsticks, breast, thigh, wings, keema), raw assorted mutton, ready-to-cook seekh, galouti, kakori, lollipop, nuggets, salami, spring rolls, marinated tikkas, fish fingers, paneer and mushroom tikka, and chicken soup bowls." },
  { q: "Are prices on the website final?", a: "Prices shown are our listed prices per pack or per kg. Because fresh stock and weights vary, we confirm the final amount when you order." },
  { q: "What are your business hours?", a: "Timings can vary by day, so please call or WhatsApp to confirm today's timings before ordering." },
  { q: "How should I store the meat after delivery?", a: "Refrigerate raw meat at 0–4 °C and cook within a day, or freeze it straight away. Ready-to-cook items should be stored as per the pack instructions, and thawed meat should not be refrozen." },
  { q: "Do you have vegetarian options?", a: "Yes — marinated paneer tikka and mushroom tikka are available as vegetarian ready-to-cook specials." },
  { q: "Can I order for parties or bulk quantities?", a: "Yes. Call or WhatsApp us with the quantity and date and we will confirm what we can arrange." },
];

/** Natural-language (voice-search style) Q&A, used visibly on pages and as FAQPage schema. */
type QA = { q: string; a: string };
export const categoryFaqs = (name: string, tips: string[]): QA[] => [
  { q: `Where can I buy ${name.toLowerCase()} near Noida Sector 150?`, a: `MEATME in Noida Sector 150 sells ${name.toLowerCase()} with free home delivery within 3 km. Call 9312243735 or WhatsApp to order.` },
  { q: `Is home delivery free for ${name.toLowerCase()}?`, a: "Yes, delivery is free within 3 km of Noida Sector 150. For other nearby areas, call to confirm." },
  { q: `How should I cook or store ${name.toLowerCase()}?`, a: tips.slice(0, 2).join(" ") },
];
export const productFaqs = (p: { name: string; weight: string; price: number }, tips: string[]): QA[] => [
  { q: `How much is ${p.name} in Noida?`, a: `${p.name} (${p.weight}) is listed at ₹${p.price.toLocaleString("en-IN")} at MEATME. Call or WhatsApp to confirm today's price and availability.` },
  { q: `Can I get ${p.name} delivered to my home?`, a: "Yes. MEATME offers free home delivery within 3 km of Noida Sector 150, and you can order by phone or WhatsApp." },
  { q: `How do I cook or store ${p.name}?`, a: tips.slice(0, 2).join(" ") },
];
export const areaFaqs = (area: string, core: boolean): QA[] => [
  { q: `Does MEATME deliver fresh chicken and mutton to ${area}?`, a: core ? `Yes, ${area} is within our free-delivery radius around Noida Sector 150.` : `Free delivery covers 3 km around Noida Sector 150. For ${area}, call or WhatsApp with your address and we will confirm.` },
  { q: `How do I order meat online in ${area}?`, a: "Add items on the website and send the order on WhatsApp, or call 9312243735 / 9599298979." },
];
