import { describe, expect, it } from "vitest";

import { addToCart, getCartTotals, readCart, removeFromCart, setCartQuantity } from "@/lib/cart";

describe("MeatMe cart", () => {
  it("adds a product and increments an existing product quantity", () => {
    const one = addToCart([], "chicken-breast");
    expect(addToCart(one, "chicken-breast")).toEqual([
      { productId: "chicken-breast", quantity: 2 },
    ]);
  });

  it("calculates the subtotal and item count from concrete prices", () => {
    const totals = getCartTotals(
      [
        { productId: "chicken-breast", quantity: 1 },
        { productId: "chicken-nuggets", quantity: 2 },
      ],
      new Map([
        ["chicken-breast", 450],
        ["chicken-nuggets", 420],
      ]),
    );
    expect(totals).toEqual({ itemCount: 3, subtotal: 1290 });
  });

  it("removes a line when its quantity is reduced to zero", () => {
    expect(setCartQuantity([{ productId: "fish-finger", quantity: 1 }], "fish-finger", 0)).toEqual([]);
    expect(removeFromCart([{ productId: "fish-finger", quantity: 2 }], "fish-finger")).toEqual([]);
  });

  it("loads only known products with positive integer quantities", () => {
    const allowed = new Set(["chicken-breast"]);
    expect(
      readCart(
        JSON.stringify([
          { productId: "chicken-breast", quantity: 2 },
          { productId: "unknown", quantity: 4 },
          { productId: "chicken-breast", quantity: -1 },
        ]),
        allowed,
      ),
    ).toEqual([{ productId: "chicken-breast", quantity: 2 }]);
  });
});