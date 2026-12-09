import type { ApiRequest, ApiResponse } from "../api/create-payment-intent.js";
import { beforeEach, describe, expect, it, vi } from "vitest";

const createPaymentIntent = vi.fn();

vi.mock("stripe", () => ({
  default: class {
    paymentIntents = { create: createPaymentIntent };
  },
}));

type MockResponse = {
  statusCode: number;
  body: unknown;
  headers: Record<string, string>;
};

const callHandler = async (method: string, body: unknown) => {
  const { default: handler } = await import("../api/create-payment-intent.js");
  const result: MockResponse = { statusCode: 0, body: undefined, headers: {} };
  const res = {
    status(code: number) {
      result.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      result.body = payload;
      return this;
    },
    setHeader(name: string, value: string) {
      result.headers[name] = value;
      return this;
    },
  };

  await handler(
    { method, body } as ApiRequest,
    res as unknown as ApiResponse,
  );
  return result;
};

describe("create-payment-intent handler", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("STRIPE_SECRET_KEY", "sk_test_dummy");
    createPaymentIntent.mockReset();
  });

  it("rejects non-POST requests", async () => {
    const result = await callHandler("GET", undefined);
    expect(result.statusCode).toBe(405);
    expect(result.headers.Allow).toBe("POST");
  });

  it("rejects an invalid cart", async () => {
    const result = await callHandler("POST", { amount: 1 });
    expect(result.statusCode).toBe(400);
    expect(createPaymentIntent).not.toHaveBeenCalled();
  });

  it("creates a payment intent with the server-side amount", async () => {
    createPaymentIntent.mockResolvedValueOnce({ client_secret: "pi_secret" });

    const result = await callHandler("POST", {
      items: [{ id: 1, quantity: 2 }],
    });

    expect(createPaymentIntent).toHaveBeenCalledWith(
      expect.objectContaining({ amount: 5000, currency: "usd" }),
    );
    expect(result).toMatchObject({
      statusCode: 200,
      body: { clientSecret: "pi_secret" },
    });
  });

  it("hides Stripe errors from the client", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    createPaymentIntent.mockRejectedValueOnce(new Error("sk_test leaked"));

    const result = await callHandler("POST", { items: [{ id: 1, quantity: 1 }] });

    expect(result.statusCode).toBe(502);
    expect(JSON.stringify(result.body)).not.toContain("sk_test");
  });

  it("fails clearly when Stripe is not configured", async () => {
    vi.stubEnv("STRIPE_SECRET_KEY", "");
    const result = await callHandler("POST", { items: [{ id: 1, quantity: 1 }] });
    expect(result.statusCode).toBe(500);
  });
});
