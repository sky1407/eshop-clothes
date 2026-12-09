import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { persisted, renderWithProviders } from "../../utils/test/test-utils";

import CartIcon from "./cart-icon.component";

describe("CartIcon", () => {
  it("shows the total item count", () => {
    renderWithProviders(<CartIcon />, {
      preloadedState: {
        cart: persisted({
          isCartOpen: false,
          cartItems: [
            { id: 1, name: "Hat", imageUrl: "", price: 10, quantity: 2 },
            { id: 2, name: "Cap", imageUrl: "", price: 20, quantity: 3 },
          ],
        }),
      },
    });

    expect(screen.getByTestId("cart-count")).toHaveTextContent("5");
  });

  it("toggles the cart dropdown", () => {
    const { store } = renderWithProviders(<CartIcon />);

    fireEvent.click(screen.getByRole("button"));
    expect(store.getState().cart.isCartOpen).toBe(true);

    fireEvent.click(screen.getByRole("button"));
    expect(store.getState().cart.isCartOpen).toBe(false);
  });
});
