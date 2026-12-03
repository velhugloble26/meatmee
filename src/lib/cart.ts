export type CartLine = { productId: string; quantity: number };

export const CART_STORAGE_KEY = "meatme-cart-v1";

export function addToCart(lines: CartLine[], productId: string): CartLine[] {
  const existing = lines.find((line) => line.productId === productId);
  if (!existing) return [...lines, { productId, quantity: 1 }];
  return lines.map((line) =>
    line.productId === productId ? { ...line, quantity: line.quantity + 1 } : line,
  );
}

export function setCartQuantity(lines: CartLine[], productId: string, quantity: number): CartLine[] {
  if (quantity < 1) return lines.filter((line) => line.productId !== productId);
  return lines.map((line) => (line.productId === productId ? { ...line, quantity } : line));
}

export function removeFromCart(lines: CartLine[], productId: string): CartLine[] {
  return lines.filter((line) => line.productId !== productId);
}

export function readCart(raw: string | null, knownProductIds: ReadonlySet<string>): CartLine[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item): CartLine[] => {
      if (
        typeof item === "object" &&
        item !== null &&
        "productId" in item &&
        typeof item.productId === "string" &&
        knownProductIds.has(item.productId) &&
        "quantity" in item &&
        typeof item.quantity === "number" &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
      ) {
        return [{ productId: item.productId, quantity: item.quantity }];
      }
      return [];
    });
  } catch {
    return [];
  }
}

export function getCartTotals(lines: CartLine[], prices: ReadonlyMap<string, number>) {
  return lines.reduce(
    (totals, line) => {
      const price = prices.get(line.productId) ?? 0;
      return {
        itemCount: totals.itemCount + line.quantity,
        subtotal: totals.subtotal + price * line.quantity,
      };
    },
    { itemCount: 0, subtotal: 0 },
  );
}