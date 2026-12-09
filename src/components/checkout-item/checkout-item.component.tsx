import { memo } from "react";

import {
  addItemToCart,
  clearItemFromCart,
  removeItemFromCart,
  type CartItem,
} from "../../store/cart/cart.slice";
import { useAppDispatch } from "../../store/hooks";

import {
  Arrow,
  BaseSpan,
  CheckoutItemContainer,
  ImageContainer,
  Quantity,
  RemoveButton,
  Value,
} from "./checkout-item.styles";

type CheckoutItemProps = {
  cartItem: CartItem;
};

const CheckoutItem = memo(({ cartItem }: CheckoutItemProps) => {
  const { name, imageUrl, price, quantity } = cartItem;
  const dispatch = useAppDispatch();

  return (
    <CheckoutItemContainer>
      <ImageContainer>
        <img src={imageUrl} alt={name} loading="lazy" />
      </ImageContainer>
      <BaseSpan>{name}</BaseSpan>
      <Quantity>
        <Arrow
          type="button"
          onClick={() => dispatch(removeItemFromCart(cartItem))}
          aria-label={`Decrease quantity of ${name}`}
        >
          &#10094;
        </Arrow>
        <Value>{quantity}</Value>
        <Arrow
          type="button"
          onClick={() => dispatch(addItemToCart(cartItem))}
          aria-label={`Increase quantity of ${name}`}
        >
          &#10095;
        </Arrow>
      </Quantity>
      <BaseSpan>${price}</BaseSpan>
      <RemoveButton
        type="button"
        onClick={() => dispatch(clearItemFromCart(cartItem))}
        aria-label={`Remove ${name} from cart`}
      >
        &#10005;
      </RemoveButton>
    </CheckoutItemContainer>
  );
});

export default CheckoutItem;
