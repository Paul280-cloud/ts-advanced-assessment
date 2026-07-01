/* ============================================================
 * EXERCISE 1 — Generic Constraints & keyof Mapping
 * ============================================================ */

export interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

type NumberKeys<T> = {
  [K in keyof T]: T[K] extends number ? K : never;
}[keyof T];

export function getField<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

export function withField<T, K extends keyof T>(obj: T, key: K, value: T[K]): T {
  return { ...obj, [key]: value };
}

export function sumBy<T, K extends NumberKeys<T>>(items: T[], key: K): number {
  return items.reduce((total, item) => total + Number(item[key]), 0);
}

export const products: Product[] = [
  { id: 1, name: "Mug", price: 80, inStock: true },
  { id: 2, name: "Notebook", price: 45, inStock: false },
];

// @ts-expect-error "colour" is not a key of Product
getField(products[0], "colour");

// @ts-expect-error price is a number, not a string
withField(products[0], "price", "expensive");

// @ts-expect-error "name" is not a number-valued field
sumBy(products, "name");
