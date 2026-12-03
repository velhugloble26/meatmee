import { PRODUCTS } from "@/data/products";
import { SITE, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

// Machine-readable catalogue for AI agents / shopping assistants.
export function GET() {
  return Response.json({
    seller: { name: SITE.name, location: SITE.locality, phone: [SITE.phone, SITE.phone2], delivery: `Free within ${SITE.deliveryRadiusKm} km` },
    currency: "INR",
    products: PRODUCTS.map((p) => ({ id: p.id, name: p.name, size: p.weight, price: p.price, categories: p.categories, url: absoluteUrl(`/products/${p.id}`), image: absoluteUrl(p.image.src) })),
  });
}
