import type { MetadataRoute } from "next";

import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} – Fresh Meat Delivery`,
    short_name: SITE.name,
    description: "Fresh chicken, mutton and ready-to-cook kebabs delivered in Noida Sector 150.",
    start_url: "/",
    display: "standalone",
    background_color: "#4e1619",
    theme_color: "#f5b90f",
    icons: [{ src: "/icon.png", sizes: "192x192", type: "image/png" }, { src: "/logo.png", sizes: "512x512", type: "image/png" }, { src: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  };
}
