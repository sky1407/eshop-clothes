import { describe, expect, it } from "vitest";

import { defaultSignUpFields, validateSignUp } from "./sign-up-form.utils";

const valid = {
  ...defaultSignUpFields,
  displayName: "Jane",
  email: "jane@example.com",
  password: "secret1",
  confirmPassword: "secret1",
};

describe("validateSignUp", () => {
  it("accepts valid input", () => {
    expect(validateSignUp(valid)).toBeNull();
  });

  it("requires a non-blank name", () => {
    expect(validateSignUp({ ...valid, displayName: "   " })).toMatch(/name/);
  });

  it("requires a minimum password length", () => {
    expect(
      validateSignUp({ ...valid, password: "123", confirmPassword: "123" }),
    ).toMatch(/at least 6/);
  });

  it("requires matching passwords", () => {
    expect(validateSignUp({ ...valid, confirmPassword: "other12" })).toBe(
      "Passwords do not match.",
    );
  });
});
