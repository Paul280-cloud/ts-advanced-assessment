/* ============================================================
 * EXERCISE 5 — unknown & User-Defined Type Guards
 * ============================================================ */

export interface User {
  id: number;
  email: string;
}

export function isUser(value: unknown): value is User {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  if (!("id" in value) || !("email" in value)) {
    return false;
  }

  return typeof value.id === "number" && typeof value.email === "string";
}

export function parseUser(value: unknown): User | null {
  return isUser(value) ? value : null;
}

export function toInt(value: string | number): number {
  if (typeof value === "number") {
    return value;
  }

  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    throw new Error("Value cannot be converted to an integer");
  }

  return parsed;
}

export const sample: unknown = { id: 1, email: "a@b.com" };
