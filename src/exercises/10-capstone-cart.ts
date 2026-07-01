/* ============================================================
 * EXERCISE 10 — Capstone: Type & Build a Shopping Cart
 * ============================================================ */

export type CartItem = {
  productId: number;
  name: string;
  unitPrice: number;
  quantity: number;
};

export type Cart = {
  items: CartItem[];
  currency: "ZAR" | "USD";
};

export function addItem(cart: Cart, item: CartItem): Cart {
  const existingItem = cart.items.find((cartItem) => cartItem.productId === item.productId);

  if (!existingItem) {
    return { ...cart, items: [...cart.items, item] };
  }

  return {
    ...cart,
    items: cart.items.map((cartItem) =>
      cartItem.productId === item.productId
        ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
        : cartItem,
    ),
  };
}

export function removeItem(cart: Cart, productId: number): Cart {
  return {
    ...cart,
    items: cart.items.filter((item) => item.productId !== productId),
  };
}

export function subtotal(cart: Cart): number {
  return cart.items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
}

export function applyDiscount(cart: Cart, rate: number): number {
  if (rate < 0 || rate > 1) {
    throw new Error("Discount rate must be between 0 and 1");
  }

  return subtotal(cart) * (1 - rate);
}

export const cart: Cart = {
  currency: "ZAR",
  items: [
    { productId: 1, name: "Mug", unitPrice: 80, quantity: 2 },
    { productId: 2, name: "Notebook", unitPrice: 45, quantity: 1 },
  ],
};

// @ts-expect-error "EUR" is not a supported currency
export const badCart: Cart = { currency: "EUR", items: [] };
