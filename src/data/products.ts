import type { StaticImageData } from "next/image";
import chickenAngaraSeekh from "@/assets/products/chicken-angara-seekh.jpg";
import chickenBreast from "@/assets/products/chicken-breast.jpg";
import chickenDrumsticks from "@/assets/products/chicken-drumsticks.jpg";
import chickenGaloti from "@/assets/products/chicken-galoti.jpg";
import chickenKeema from "@/assets/products/chicken-keema.jpg";
import chickenLolypop from "@/assets/products/chicken-lolypop.jpg";
import chickenMalaiTikka from "@/assets/products/chicken-malai-tikka.jpg";
import chickenNuggets from "@/assets/products/chicken-nuggets.jpg";
import chickenSalami from "@/assets/products/chicken-salami.jpg";
import chickenSeekh from "@/assets/products/chicken-seekh.jpg";
import chickenSoup from "@/assets/products/chicken-soup.jpg";
import chickenSpringRoll from "@/assets/products/chicken-spring-roll.jpg";
import chickenThigh from "@/assets/products/chicken-thigh.jpg";
import chickenTikka from "@/assets/products/chicken-tikka.jpg";
import chickenWholeLeg from "@/assets/products/chicken-whole-leg.jpg";
import chickenWings from "@/assets/products/chicken-wings.jpg";
import fishFinger from "@/assets/products/fish-finger.jpg";
import mushroomTikka from "@/assets/products/mushroom-tikka.jpg";
import muttonAssorted from "@/assets/products/mutton-assorted.jpg";
import muttonGalouti from "@/assets/products/mutton-galouti.jpg";
import muttonKakori from "@/assets/products/mutton-kakori.jpg";
import muttonSeekh from "@/assets/products/mutton-seekh.jpg";
import paneerTikka from "@/assets/products/paneer-tikka.jpg";
import rawChickenCurryCut from "@/assets/products/raw-chicken-curry-cut.jpg";
import rawChicken from "@/assets/products/raw-chicken.jpg";

export const PRODUCT_CATEGORIES = [
  "All Products",
  "Fresh Chicken",
  "Mutton",
  "Ready to Cook",
  "Fish",
  "Vegetarian Specials",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];
export type CatalogCategory = Exclude<ProductCategory, "All Products">;

export type Product = {
  id: string;
  name: string;
  weight: string;
  price: number;
  image: StaticImageData;
  categories: CatalogCategory[];
};

export const PRODUCTS: Product[] = [
  { id: "raw-chicken-curry-cut", name: "Raw Chicken Curry Cut", weight: "700–800 gm", price: 320, image: rawChickenCurryCut, categories: ["Fresh Chicken"] },
  { id: "raw-chicken", name: "Raw Chicken", weight: "1 Kg", price: 380, image: rawChicken, categories: ["Fresh Chicken"] },
  { id: "chicken-whole-leg", name: "Chicken Whole Leg", weight: "1 Kg", price: 490, image: chickenWholeLeg, categories: ["Fresh Chicken"] },
  { id: "chicken-legs-drumsticks", name: "Chicken Legs (Drumsticks)", weight: "1 Kg", price: 450, image: chickenDrumsticks, categories: ["Fresh Chicken"] },
  { id: "chicken-breast", name: "Chicken Breast", weight: "1 Kg", price: 450, image: chickenBreast, categories: ["Fresh Chicken"] },
  { id: "chicken-mince-keema", name: "Chicken Mince (Keema)", weight: "1 Kg", price: 480, image: chickenKeema, categories: ["Fresh Chicken"] },
  { id: "chicken-thigh", name: "Chicken Thigh", weight: "1 Kg", price: 480, image: chickenThigh, categories: ["Fresh Chicken"] },
  { id: "chicken-wings", name: "Chicken Wings", weight: "1 Kg", price: 450, image: chickenWings, categories: ["Fresh Chicken"] },
  { id: "mutton-raw-assorted", name: "Mutton Raw Assorted", weight: "1 Kg", price: 1000, image: muttonAssorted, categories: ["Mutton"] },
  { id: "chicken-seekh", name: "Chicken Seekh", weight: "500 gm", price: 450, image: chickenSeekh, categories: ["Fresh Chicken", "Ready to Cook"] },
  { id: "chicken-angara-seekh", name: "Chicken Angara Seekh (Hot & Spicy)", weight: "500 gm", price: 500, image: chickenAngaraSeekh, categories: ["Fresh Chicken", "Ready to Cook"] },
  { id: "mutton-seekh", name: "Mutton Seekh", weight: "500 gm", price: 599, image: muttonSeekh, categories: ["Mutton", "Ready to Cook"] },
  { id: "mutton-galouti", name: "Mutton Galouti", weight: "500 gm", price: 599, image: muttonGalouti, categories: ["Mutton", "Ready to Cook"] },
  { id: "mutton-kakori", name: "Mutton Kakori", weight: "500 gm", price: 599, image: muttonKakori, categories: ["Mutton", "Ready to Cook"] },
  { id: "chicken-lolypop", name: "Chicken Lolypop", weight: "500 gm", price: 450, image: chickenLolypop, categories: ["Fresh Chicken", "Ready to Cook"] },
  { id: "chicken-galoti", name: "Chicken Galoti", weight: "500 gm", price: 420, image: chickenGaloti, categories: ["Fresh Chicken", "Ready to Cook"] },
  { id: "chicken-nuggets", name: "Chicken Nuggets", weight: "500 gm", price: 420, image: chickenNuggets, categories: ["Fresh Chicken", "Ready to Cook"] },
  { id: "chicken-salami", name: "Chicken Salami", weight: "500 gm", price: 450, image: chickenSalami, categories: ["Fresh Chicken", "Ready to Cook"] },
  { id: "fish-finger", name: "Fish Finger", weight: "500 gm", price: 650, image: fishFinger, categories: ["Fish", "Ready to Cook"] },
  { id: "chicken-spring-roll", name: "Chicken Spring Roll", weight: "500 gm", price: 300, image: chickenSpringRoll, categories: ["Fresh Chicken", "Ready to Cook"] },
  { id: "marinated-chicken-tikka", name: "Marinated Chicken Tikka", weight: "500 gm", price: 400, image: chickenTikka, categories: ["Fresh Chicken", "Ready to Cook"] },
  { id: "marinated-chicken-malai-tikka", name: "Marinated Chicken Malai Tikka", weight: "500 gm", price: 500, image: chickenMalaiTikka, categories: ["Fresh Chicken", "Ready to Cook"] },
  { id: "marinated-paneer-tikka", name: "Marinated Paneer Tikka", weight: "500 gm", price: 350, image: paneerTikka, categories: ["Vegetarian Specials", "Ready to Cook"] },
  { id: "marinated-mushroom-tikka", name: "Marinated Mushroom Tikka", weight: "500 gm", price: 350, image: mushroomTikka, categories: ["Vegetarian Specials", "Ready to Cook"] },
  { id: "fresh-chicken-soup-bowl", name: "Fresh Chicken Soup Bowl", weight: "1 Bowl", price: 150, image: chickenSoup, categories: ["Fresh Chicken", "Ready to Cook"] },
];

export const formatPrice = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const productWhatsAppMessage = (product: Product) =>
  `Hello MeatMe, I want to order ${product.name} (${product.weight}) for ${formatPrice(product.price)}. Please confirm availability.`;