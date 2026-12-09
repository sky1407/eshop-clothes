import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { USER_INITIAL_STATE } from "../../store/user/user.slice";
import { signOutUser } from "../../utils/firebase/firebase.utils";
import { persisted, renderWithProviders } from "../../utils/test/test-utils";

import Navigation from "./navigation.component";

const signedInUser = {
  id: "uid-1",
  displayName: "Jane",
  email: "jane@example.com",
  createdAt: "2026-01-01T00:00:00.000Z",
};

describe("Navigation", () => {
  it("shows a sign in link when no user is signed in", () => {
    renderWithProviders(<Navigation />);

    expect(screen.getByRole("link", { name: /sign in/i })).toHaveAttribute(
      "href",
      "/auth",
    );
    expect(screen.queryByRole("button", { name: /sign out/i })).toBeNull();
  });

  it("signs out a signed in user", async () => {
    vi.mocked(signOutUser).mockResolvedValueOnce();
    const { store } = renderWithProviders(<Navigation />, {
      preloadedState: {
        user: { ...USER_INITIAL_STATE, currentUser: signedInUser },
      },
    });

    fireEvent.click(screen.getByRole("button", { name: /sign out/i }));

    expect(signOutUser).toHaveBeenCalled();
    await vi.waitFor(() => expect(store.getState().user.currentUser).toBeNull());
    expect(await screen.findByRole("link", { name: /sign in/i })).toBeVisible();
  });

  it("renders the cart dropdown only when the cart is open", () => {
    renderWithProviders(<Navigation />, {
      preloadedState: { cart: persisted({ isCartOpen: true, cartItems: [] }) },
    });

    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
  });

  it("hides the cart dropdown when the cart is closed", () => {
    renderWithProviders(<Navigation />);
    expect(screen.queryByText("Your cart is empty")).toBeNull();
  });
});
