import { describe, expect, it } from "vitest";

import {
  MAX_QUANTITY_PER_ITEM,
  calculateAmountInCents,
  parsePaymentRequest,
} from "./payment.js";

describe("parsePaymentRequest", () => {
  it("accepts a valid cart", () => {
    expect(parsePaymentRequest({ items: [{ id: 1, quantity: 2 }] })).toEqual([
      { id: 1, quantity: 2 },
    ]);
  });

  it.each([
    ["null body", null],
    ["missing items", {}],
    ["empty items", { items: [] }],
    ["unknown product", { items: [{ id: 9999, quantity: 1 }] }],
    ["zero quantity", { items: [{ id: 1, quantity: 0 }] }],
    ["negative quantity", { items: [{ id: 1, quantity: -1 }] }],
    ["fractional quantity", { items: [{ id: 1, quantity: 1.5 }] }],
    ["too large quantity", { items: [{ id: 1, quantity: MAX_QUANTITY_PER_ITEM + 1 }] }],
    ["string id", { items: [{ id: "1", quantity: 1 }] }],
    ["client-supplied price is ignored shape", { amount: 1 }],
  ])("rejects %s", (_label, body) => {
    expect(parsePaymentRequest(body)).toBeNull();
  });
});

describe("calculateAmountInCents", () => {
  it("uses server-side prices", () => {
    expect(
      calculateAmountInCents([
        { id: 1, quantity: 2 },
        { id: 2, quantity: 1 },
      ]),
    ).toBe((25 * 2 + 18) * 100);
  });
});
