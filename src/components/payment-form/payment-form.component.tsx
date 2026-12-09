import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useState, type FormEvent } from "react";

import type { CreatePaymentIntentResponse } from "../../../shared/payment";
import { selectCartItems, selectCartTotal } from "../../store/cart/cart.selector";
import { clearCart } from "../../store/cart/cart.slice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { selectCurrentUser } from "../../store/user/user.selector";
import { BUTTON_TYPE_CLASSES } from "../button/button.types";

import {
  FormContainer,
  PaymentButton,
  PaymentFormContainer,
  StatusMessage,
  TestCardHint,
} from "./payment-form.styles";

type PaymentStatus =
  | { type: "idle" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

const createPaymentIntent = async (
  items: { id: number; quantity: number }[],
): Promise<string> => {
  const response = await fetch("/api/create-payment-intent", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items }),
  });

  const data = (await response.json().catch(() => null)) as
    | CreatePaymentIntentResponse
    | null;

  if (!response.ok || !data || "error" in data) {
    throw new Error(
      data && "error" in data ? data.error : "Payment could not be started.",
    );
  }

  return data.clientSecret;
};

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const dispatch = useAppDispatch();
  const amount = useAppSelector(selectCartTotal);
  const cartItems = useAppSelector(selectCartItems);
  const currentUser = useAppSelector(selectCurrentUser);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [status, setStatus] = useState<PaymentStatus>({ type: "idle" });

  const paymentHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cardDetails = elements?.getElement(CardElement);
    if (!stripe || !cardDetails || cartItems.length === 0) return;

    setIsProcessingPayment(true);
    setStatus({ type: "idle" });

    try {
      const clientSecret = await createPaymentIntent(
        cartItems.map(({ id, quantity }) => ({ id, quantity })),
      );

      const paymentResult = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardDetails,
          billing_details: {
            name: currentUser?.displayName || "Guest",
            email: currentUser?.email || undefined,
          },
        },
      });

      if (paymentResult.error) {
        setStatus({
          type: "error",
          message: paymentResult.error.message ?? "Payment failed.",
        });
      } else if (paymentResult.paymentIntent.status === "succeeded") {
        setStatus({
          type: "success",
          message: `Payment of $${amount} successful. Thank you for your order!`,
        });
        cardDetails.clear();
        dispatch(clearCart());
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Payment failed.",
      });
    } finally {
      setIsProcessingPayment(false);
    }
  };

  return (
    <PaymentFormContainer>
      <FormContainer onSubmit={paymentHandler}>
        <h2>Credit Card Payment:</h2>
        <TestCardHint>
          Test mode – use card 4242 4242 4242 4242, any future date and any CVC.
        </TestCardHint>
        <CardElement />
        {status.type !== "idle" && (
          <StatusMessage
            role={status.type === "error" ? "alert" : "status"}
            $isError={status.type === "error"}
          >
            {status.message}
          </StatusMessage>
        )}
        <PaymentButton
          type="submit"
          isLoading={isProcessingPayment}
          disabled={!stripe || cartItems.length === 0}
          buttonType={BUTTON_TYPE_CLASSES.inverted}
        >
          Pay now
        </PaymentButton>
      </FormContainer>
    </PaymentFormContainer>
  );
};

export default PaymentForm;
