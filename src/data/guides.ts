export type Guide = {
  slug: string;
  title: string;
  description: string;
  date: string;
  sections: { h: string; p: string[] }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "how-to-choose-fresh-chicken",
    title: "How to Choose Fresh Chicken: 7 Quick Checks",
    description: "Simple checks for colour, smell, texture and packaging so you always buy fresh, good-quality chicken.",
    date: "2026-12-02",
    sections: [
      { h: "Look at the colour", p: ["Fresh raw chicken is pink to light pink-beige with no grey or greenish patches. Skin, if present, should look moist but not slimy."] },
      { h: "Smell it", p: ["Fresh chicken has almost no smell. A sour, sulphur-like or ammonia smell means it is past its best."] },
      { h: "Check texture and liquid", p: ["The meat should feel firm and spring back when pressed. Sticky or slimy surfaces and a lot of cloudy liquid in the pack are warning signs."] },
      { h: "Check packaging and handling", p: ["Choose sealed, clean packs from a source that keeps meat chilled. Buy chicken last on a shopping trip, or order it for home delivery so it stays cold.", "At home, refrigerate at 0–4 °C straight away and cook within a day, or freeze."] },
      { h: "Match the cut to the dish", p: ["Curry cut for gravies, breast for grills and stir-fries, thigh for juicy tikka, wings and drumsticks for frying or roasting, and keema for kebabs, parathas and kofta."] },
    ],
  },
  {
    slug: "chicken-cuts-guide",
    title: "Chicken Cuts Explained: Curry Cut, Breast, Thigh, Wings & Legs",
    description: "Which chicken cut to use for curry, tikka, roast, fry or kebabs — a practical guide.",
    date: "2026-12-02",
    sections: [
      { h: "Curry cut", p: ["Bone-in pieces that give gravies body and flavour. Best for butter chicken, kadhai, korma and everyday curry."] },
      { h: "Breast", p: ["Lean and quick-cooking. Ideal for grills, salads, stir-fries and sandwiches; avoid overcooking so it stays juicy."] },
      { h: "Thigh", p: ["More fat and flavour than breast, so it stays tender in tikka, tandoori and quick sautés."] },
      { h: "Wings and drumsticks", p: ["Great for roasting, air-frying and deep-frying. Marinate for at least 30 minutes for the best flavour."] },
      { h: "Keema (mince)", p: ["Used for seekh kebabs, keema matar, koftas and stuffed parathas. Cook until fully done and no pink remains."] },
    ],
  },
  {
    slug: "seekh-kebab-vs-galouti-vs-kakori",
    title: "Seekh vs Galouti vs Kakori Kebab: What's the Difference?",
    description: "Texture, spice and cooking differences between three popular Awadhi-style kebabs.",
    date: "2026-12-02",
    sections: [
      { h: "Seekh kebab", p: ["Spiced minced meat moulded on a skewer and grilled. It has a firmer bite and is the easiest to cook at home on a grill pan, tandoor or air fryer."] },
      { h: "Galouti kebab", p: ["A famously soft, melt-in-the-mouth kebab from Lucknow, traditionally pan-cooked and served with ulte tawe ka paratha."] },
      { h: "Kakori kebab", p: ["Also from the Awadh region, kakori is smooth and tender with a delicate spice blend, usually cooked on skewers or a tawa."] },
      { h: "Which should you pick?", p: ["Choose seekh for a classic grilled starter, galouti for ultra-soft kebabs in burgers or parathas, and kakori for a gentle, aromatic flavour."] },
    ],
  },
  {
    slug: "how-to-store-raw-chicken-and-mutton",
    title: "How to Store Raw Chicken and Mutton Safely at Home",
    description: "Fridge and freezer storage basics, thawing rules and cross-contamination tips for raw meat.",
    date: "2026-12-02",
    sections: [
      { h: "Refrigerator", p: ["Keep raw meat at 0–4 °C on the lowest shelf in a covered container so juices cannot drip onto other food. Cook within a day."] },
      { h: "Freezer", p: ["If you will not cook within a day, freeze in portions in airtight bags. Label with the date."] },
      { h: "Thawing", p: ["Thaw in the refrigerator, or in cold water in a sealed bag. Do not leave meat out on the counter, and do not refreeze meat once it has thawed unless you cook it first."] },
      { h: "Avoid cross-contamination", p: ["Use separate chopping boards and knives for raw meat, wash hands and surfaces after handling, and never rinse raw chicken under the tap, which can splash bacteria around the kitchen."] },
      { h: "Cook to a safe temperature", p: ["Poultry and mince should reach 74 °C (165 °F) in the thickest part."] },
    ],
  },
  {
    slug: "how-to-cook-marinated-tikka-at-home",
    title: "How to Cook Marinated Chicken, Paneer & Mushroom Tikka at Home",
    description: "Oven, air fryer, tawa and grill methods for restaurant-style tikka using ready-to-cook marinated packs.",
    date: "2026-12-02",
    sections: [
      { h: "Before you start", p: ["Take the tikka out of the fridge 15–20 minutes before cooking and pat off excess marinade liquid. Thread on skewers if you like."] },
      { h: "Oven or air fryer", p: ["Preheat to about 200 °C. Cook chicken tikka 12–18 minutes, turning once, until cooked through. Paneer and mushroom need less time, around 8–12 minutes."] },
      { h: "Tawa or grill pan", p: ["Heat the pan well, brush with a little oil and cook on medium-high heat, turning for even charring."] },
      { h: "Finish", p: ["Brush with a little butter, squeeze lemon and add chaat masala and sliced onion. Serve with mint chutney."] },
    ],
  },
  {
    slug: "mutton-cooking-tips-for-tender-meat",
    title: "Mutton Cooking Tips for Tender, Flavourful Curry",
    description: "How to marinate, brown and slow-cook mutton so it turns out tender every time.",
    date: "2026-12-02",
    sections: [
      { h: "Marinate", p: ["Marinate mutton with yoghurt, ginger-garlic paste and spices for at least an hour; overnight in the fridge is even better."] },
      { h: "Brown well", p: ["Sear the meat on high heat in batches before adding liquid. This builds deep flavour."] },
      { h: "Cook low and slow", p: ["Simmer covered on low heat, or use a pressure cooker for 5–8 whistles depending on the cut. Cook until the meat is tender and easily pulls off the bone."] },
      { h: "Rest and serve", p: ["Let the curry rest for 10 minutes so flavours settle, and finish with garam masala and coriander."] },
    ],
  },
  {
    slug: "party-menu-ideas-with-kebabs-and-tikka",
    title: "Easy House-Party Menu Ideas with Kebabs, Tikka & Snacks",
    description: "Plan a no-stress party menu with ready-to-cook kebabs, tikka, lollipops, nuggets and vegetarian options.",
    date: "2026-12-02",
    sections: [
      { h: "Starters", p: ["Mix chicken seekh, malai tikka and lollipops with paneer or mushroom tikka so vegetarians are covered."] },
      { h: "Kids' snacks", p: ["Chicken nuggets, spring rolls and fish fingers cook fast in an air fryer."] },
      { h: "Mains", p: ["Add a pot of mutton or chicken curry with rice or rumali roti. Keema parathas also work well."] },
      { h: "Plan quantities", p: ["As a rough guide, allow 4–6 pieces of starter per adult. For bulk or party orders, call or WhatsApp us in advance."] },
    ],
  },
  {
    slug: "protein-rich-chicken-recipes-for-weeknights",
    title: "Quick Weeknight Chicken Ideas Using Breast, Thigh and Keema",
    description: "Fast, simple dinner ideas using fresh chicken cuts delivered to your door.",
    date: "2026-12-02",
    sections: [
      { h: "Garlic-pepper chicken breast", p: ["Slice breast, marinate with garlic, pepper, salt and lemon for 15 minutes and sauté on high heat for a few minutes."] },
      { h: "One-pan thigh masala", p: ["Brown thigh pieces, add onion-tomato masala and simmer for 15–20 minutes."] },
      { h: "Keema pav or paratha filling", p: ["Cook keema with onion, tomato and spices until dry and fully cooked, then serve with pav or stuff into parathas."] },
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
