import shoppingBagUrl from "../../assets/shopping-bag.svg";
import { selectCartCount, selectIsCartOpen } from "../../store/cart/cart.selector";
import { setIsCartOpen } from "../../store/cart/cart.slice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";

import { CartIconContainer, ItemCount, ShoppingIcon } from "./cart-icon.styles";

const CartIcon = () => {
  const dispatch = useAppDispatch();
  const isCartOpen = useAppSelector(selectIsCartOpen);
  const cartCount = useAppSelector(selectCartCount);

  return (
    <CartIconContainer
      type="button"
      onClick={() => dispatch(setIsCartOpen(!isCartOpen))}
      aria-label={`Shopping bag, ${cartCount} items`}
      aria-expanded={isCartOpen}
    >
      <ShoppingIcon src={shoppingBagUrl} alt="" />
      <ItemCount data-testid="cart-count">{cartCount}</ItemCount>
    </CartIconContainer>
  );
};

export default CartIcon;
