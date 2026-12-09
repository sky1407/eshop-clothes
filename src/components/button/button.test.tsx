import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Button from "./button.component";
import { BUTTON_TYPE_CLASSES } from "./button.types";

describe("Button", () => {
  it("renders the base button by default", () => {
    render(<Button>Test</Button>);
    expect(screen.getByRole("button")).toHaveStyle({
      backgroundColor: "rgb(0, 0, 0)",
    });
  });

  it("renders the google button", () => {
    render(<Button buttonType={BUTTON_TYPE_CLASSES.google}>Google</Button>);
    expect(screen.getByRole("button")).toHaveStyle({
      backgroundColor: "rgb(66, 133, 244)",
    });
  });

  it("renders the inverted button", () => {
    render(<Button buttonType={BUTTON_TYPE_CLASSES.inverted}>Inverted</Button>);
    expect(screen.getByRole("button")).toHaveStyle({
      backgroundColor: "rgb(255, 255, 255)",
    });
  });

  it("shows a spinner and is disabled while loading", () => {
    render(<Button isLoading>Pay</Button>);
    const button = screen.getByRole("button");

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(screen.getByTestId("button-spinner")).toBeInTheDocument();
    expect(screen.queryByText("Pay")).not.toBeInTheDocument();
  });
});
