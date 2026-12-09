import { describe, expect, it } from "vitest";

import {
  CART_INITIAL_STATE,
  addCartItem,
  addItemToCart,
  cartReducer,
  clearCart,
  clearCartItem,
  clearItemFromCart,
  removeCartItem,
  removeItemFromCart,
  setIsCartOpen,
  type CartItem,
} from "./cart.slice";

const hat = { id: 1, name: "Brown Brim", imageUrl: "hat.png", price: 25 };
const beanie = { id: 2, name: "Blue Beanie", imageUrl: "beanie.png", price: 18 };

describe("cart helpers", () => {
  it("adds a new product with quantity 1", () => {
    expect(addCartItem([], hat)).toEqual([{ ...hat, quantity: 1 }]);
  });

  it("increments quantity of an existing product", () => {
    const cart: CartItem[] = [{ ...hat, quantity: 2 }];
    expect(addCartItem(cart, hat)).toEqual([{ ...hat, quantity: 3 }]);
  });

  it("does not mutate the original cart", () => {
    const cart: CartItem[] = [{ ...hat, quantity: 1 }];
    addCartItem(cart, hat);
    expect(cart[0].quantity).toBe(1);
  });

  it("decrements quantity when removing an item with quantity > 1", () => {
    const cart: CartItem[] = [{ ...hat, quantity: 2 }];
    expect(removeCartItem(cart, cart[0])).toEqual([{ ...hat, quantity: 1 }]);
  });

  it("removes the item when its quantity reaches zero", () => {
    const cart: CartItem[] = [
      { ...hat, quantity: 1 },
      { ...beanie, quantity: 1 },
    ];
    expect(removeCartItem(cart, cart[0])).toEqual([{ ...beanie, quantity: 1 }]);
  });

  it("returns the same cart when removing an unknown item", () => {
    const cart: CartItem[] = [{ ...hat, quantity: 1 }];
    expect(removeCartItem(cart, { ...beanie, quantity: 1 })).toBe(cart);
  });

  it("clears an item regardless of quantity", () => {
    const cart: CartItem[] = [{ ...hat, quantity: 5 }];
    expect(clearCartItem(cart, cart[0])).toEqual([]);
  });
});

describe("cartReducer", () => {
  it("toggles the cart dropdown", () => {
    const state = cartReducer(CART_INITIAL_STATE, setIsCartOpen(true));
    expect(state.isCartOpen).toBe(true);
  });

  it("handles add, remove, clear item and clear cart", () => {
    let state = cartReducer(CART_INITIAL_STATE, addItemToCart(hat));
    state = cartReducer(state, addItemToCart(hat));
    state = cartReducer(state, addItemToCart(beanie));
    expect(state.cartItems).toEqual([
      { ...hat, quantity: 2 },
      { ...beanie, quantity: 1 },
    ]);

    state = cartReducer(state, removeItemFromCart(state.cartItems[0]));
    expect(state.cartItems[0].quantity).toBe(1);

    state = cartReducer(state, clearItemFromCart(state.cartItems[1]));
    expect(state.cartItems).toEqual([{ ...hat, quantity: 1 }]);

    state = cartReducer(state, clearCart());
    expect(state.cartItems).toEqual([]);
  });
});
