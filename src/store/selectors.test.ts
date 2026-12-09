import { describe, expect, it } from "vitest";

import { selectCartCount, selectCartTotal } from "./cart/cart.selector";
import { CART_INITIAL_STATE } from "./cart/cart.slice";
import { selectCategoriesMap } from "./categories/category.selector";
import { CATEGORIES_INITIAL_STATE } from "./categories/category.slice";
import type { RootState } from "./store";
import { USER_INITIAL_STATE } from "./user/user.slice";
import { persisted } from "../utils/test/test-utils";

const buildState = (overrides: Partial<RootState> = {}): RootState => ({
  user: USER_INITIAL_STATE,
  categories: CATEGORIES_INITIAL_STATE,
  cart: persisted(CART_INITIAL_STATE),
  ...overrides,
});

describe("cart selectors", () => {
  const state = buildState({
    cart: persisted({
      isCartOpen: false,
      cartItems: [
        { id: 1, name: "Hat", imageUrl: "", price: 25, quantity: 2 },
        { id: 2, name: "Beanie", imageUrl: "", price: 18, quantity: 1 },
      ],
    }),
  });

  it("counts all items in the cart", () => {
    expect(selectCartCount(state)).toBe(3);
  });

  it("sums the cart total", () => {
    expect(selectCartTotal(state)).toBe(68);
  });

  it("returns zero for an empty cart", () => {
    expect(selectCartCount(buildState())).toBe(0);
    expect(selectCartTotal(buildState())).toBe(0);
  });
});

describe("category selectors", () => {
  it("maps categories by lowercase title", () => {
    const hats = [{ id: 1, name: "Hat", imageUrl: "", price: 25 }];
    const state = buildState({
      categories: {
        ...CATEGORIES_INITIAL_STATE,
        isLoading: false,
        categories: [{ title: "Hats", items: hats }],
      },
    });

    expect(selectCategoriesMap(state)).toEqual({ hats });
  });

  it("memoizes the categories map", () => {
    const state = buildState();
    expect(selectCategoriesMap(state)).toBe(selectCategoriesMap(state));
  });
});
