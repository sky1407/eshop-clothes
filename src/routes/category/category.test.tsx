import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { CATEGORIES_INITIAL_STATE } from "../../store/categories/category.slice";
import { renderWithProviders } from "../../utils/test/test-utils";

import Category from "./category.component";

const preloadedState = {
  categories: {
    ...CATEGORIES_INITIAL_STATE,
    isLoading: false,
    categories: [
      {
        title: "Hats",
        items: [
          { id: 1, name: "Brown Brim", imageUrl: "brim.png", price: 25 },
          { id: 2, name: "Blue Beanie", imageUrl: "beanie.png", price: 18 },
        ],
      },
    ],
  },
};

describe("Category", () => {
  it("renders all products of the category from the URL", () => {
    renderWithProviders(<Category />, {
      preloadedState,
      route: "/hats",
      path: "/:category",
    });

    expect(screen.getByRole("heading", { name: "HATS" })).toBeInTheDocument();
    expect(screen.getByText("Brown Brim")).toBeInTheDocument();
    expect(screen.getByText("Blue Beanie")).toBeInTheDocument();
  });

  it("adds a product to the cart", () => {
    const { store } = renderWithProviders(<Category />, {
      preloadedState,
      route: "/hats",
      path: "/:category",
    });

    fireEvent.click(screen.getByRole("button", { name: "Add Brown Brim to cart" }));

    expect(store.getState().cart.cartItems).toEqual([
      { id: 1, name: "Brown Brim", imageUrl: "brim.png", price: 25, quantity: 1 },
    ]);
  });

  it("shows a message for an unknown category", () => {
    renderWithProviders(<Category />, {
      preloadedState,
      route: "/socks",
      path: "/:category",
    });

    expect(screen.getByText(/was not found/i)).toBeInTheDocument();
  });
});
