import type { Metadata } from "next";

import { PageLd } from "@/components/json-ld";
import Home from "@/components/home";

export const metadata: Metadata = {
  title: "MEATME | Fresh Meat Delivery in Noida Sector 150",
  description:
    "Order premium fresh chicken, mutton and ready-to-cook favourites from MEATME with free delivery within 3 km of Noida Sector 150.",
  openGraph: {
    title: "MEATME | Exceptional Meats, Delivered Fresh",
    description:
      "Premium chicken, mutton and ready-to-cook favourites delivered fresh in Noida Sector 150.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return (
    <>
      <PageLd path="/" name="MEATME – Fresh Meat Delivery in Noida Sector 150" description="Fresh chicken, mutton and ready-to-cook favourites with free delivery within 3 km." />
      <Home />
    </>
  );
}
