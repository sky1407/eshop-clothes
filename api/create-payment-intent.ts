import type { IncomingMessage, ServerResponse } from "node:http";
import Stripe from "stripe";

import {
  calculateAmountInCents,
  parsePaymentRequest,
  type CreatePaymentIntentResponse,
} from "../shared/payment.js";

export type ApiRequest = IncomingMessage & { body?: unknown };

export type ApiResponse = ServerResponse & {
  status: (statusCode: number) => ApiResponse;
  json: (body: unknown) => ApiResponse;
};

const secretKey = process.env.STRIPE_SECRET_KEY;
const stripe = secretKey ? new Stripe(secretKey) : null;

export default async function handler(
  req: ApiRequest,
  res: ApiResponse,
) {
  const send = (status: number, body: CreatePaymentIntentResponse) =>
    res.status(status).json(body);

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(405, { error: "Method not allowed." });
  }

  if (!stripe) {
    return send(500, { error: "Payments are not configured." });
  }

  const lineItems = parsePaymentRequest(req.body);
  if (!lineItems) {
    return send(400, { error: "Invalid cart contents." });
  }

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: calculateAmountInCents(lineItems),
      currency: "usd",
      allowed_payment_method_types: ["card"],
    });

    if (!paymentIntent.client_secret) {
      return send(502, { error: "Payment could not be started." });
    }

    return send(200, { clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error("Failed to create payment intent", error);
    return send(502, { error: "Payment could not be started." });
  }
}
