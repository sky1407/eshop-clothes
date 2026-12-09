import { SHOP_DATA, type ShopItem } from "./shop-data.js";

export type PaymentLineItem = {
  id: number;
  quantity: number;
};

export type CreatePaymentIntentRequest = {
  items: PaymentLineItem[];
};

export type CreatePaymentIntentResponse =
  | { clientSecret: string }
  | { error: string };

export const MAX_QUANTITY_PER_ITEM = 99;
export const MAX_LINE_ITEMS = 100;

const PRODUCTS_BY_ID = new Map<number, ShopItem>(
  SHOP_DATA.flatMap((category) => category.items).map((item) => [item.id, item]),
);

const isPositiveInteger = (value: unknown, max: number): value is number =>
  typeof value === "number" &&
  Number.isInteger(value) &&
  value > 0 &&
  value <= max;

export const parsePaymentRequest = (body: unknown): PaymentLineItem[] | null => {
  if (typeof body !== "object" || body === null || !("items" in body)) {
    return null;
  }

  const { items } = body;
  if (!Array.isArray(items) || items.length === 0 || items.length > MAX_LINE_ITEMS) {
    return null;
  }

  const lineItems: PaymentLineItem[] = [];
  for (const item of items as unknown[]) {
    if (typeof item !== "object" || item === null) return null;
    const { id, quantity } = item as Record<string, unknown>;
    if (!isPositiveInteger(id, Number.MAX_SAFE_INTEGER)) return null;
    if (!isPositiveInteger(quantity, MAX_QUANTITY_PER_ITEM)) return null;
    if (!PRODUCTS_BY_ID.has(id)) return null;
    lineItems.push({ id, quantity });
  }

  return lineItems;
};

export const calculateAmountInCents = (lineItems: PaymentLineItem[]): number =>
  lineItems.reduce((total, { id, quantity }) => {
    const product = PRODUCTS_BY_ID.get(id);
    if (!product) throw new Error(`Unknown product id: ${id}`);
    return total + Math.round(product.price * 100) * quantity;
  }, 0);
