import { Suspense } from "react";
import { Outlet } from "react-router";

import crownUrl from "../../assets/crown.svg";
import CartDropdown from "../../components/cart-dropdown/cart-dropdown.component";
import CartIcon from "../../components/cart-icon/cart-icon.component";
import Spinner from "../../components/spinner/spinner.component";
import { selectIsCartOpen } from "../../store/cart/cart.selector";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { selectCurrentUser } from "../../store/user/user.selector";
import { signOutStart } from "../../store/user/user.slice";

import {
  LogoContainer,
  NavigationContainer,
  NavLink,
  NavLinkButton,
  NavLinks,
} from "./navigation.styles";

const Navigation = () => {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(selectCurrentUser);
  const isCartOpen = useAppSelector(selectIsCartOpen);

  return (
    <>
      <NavigationContainer>
        <LogoContainer to="/" aria-label="Eshop Clothes home">
          <img src={crownUrl} alt="" />
        </LogoContainer>
        <NavLinks>
          <NavLink to="/shop">SHOP</NavLink>
          {currentUser ? (
            <NavLinkButton type="button" onClick={() => dispatch(signOutStart())}>
              SIGN OUT
            </NavLinkButton>
          ) : (
            <NavLink to="/auth">SIGN IN</NavLink>
          )}
          <CartIcon />
        </NavLinks>
        {isCartOpen && <CartDropdown />}
      </NavigationContainer>
      <main>
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
};

export default Navigation;
