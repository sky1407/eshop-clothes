import { Elements } from "@stripe/react-stripe-js";

import CheckoutItem from "../../components/checkout-item/checkout-item.component";
import PaymentForm from "../../components/payment-form/payment-form.component";
import { selectCartItems, selectCartTotal } from "../../store/cart/cart.selector";
import { useAppSelector } from "../../store/hooks";
import { stripePromise } from "../../utils/stripe/stripe.utils";

import {
  CheckoutContainer,
  CheckoutHeader,
  EmptyCart,
  HeaderBlock,
  PaymentUnavailable,
  Total,
} from "./checkout.styles";

const HEADERS = ["Product", "Description", "Quantity", "Price", "Remove"];

const Checkout = () => {
  const cartItems = useAppSelector(selectCartItems);
  const cartTotal = useAppSelector(selectCartTotal);

  return (
    <CheckoutContainer>
      <CheckoutHeader>
        {HEADERS.map((header) => (
          <HeaderBlock key={header}>
            <span>{header}</span>
          </HeaderBlock>
        ))}
      </CheckoutHeader>
      {cartItems.length === 0 && <EmptyCart>Your cart is empty.</EmptyCart>}
      {cartItems.map((cartItem) => (
        <CheckoutItem key={cartItem.id} cartItem={cartItem} />
      ))}
      <Total>Total: ${cartTotal}</Total>
      {stripePromise ? (
        <Elements stripe={stripePromise}>
          <PaymentForm />
        </Elements>
      ) : (
        <PaymentUnavailable>Payments are not configured.</PaymentUnavailable>
      )}
    </CheckoutContainer>
  );
};

export default Checkout;
