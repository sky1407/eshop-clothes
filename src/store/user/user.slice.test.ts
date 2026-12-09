import { describe, expect, it } from "vitest";

import {
  USER_INITIAL_STATE,
  clearUserError,
  emailSignInStart,
  signInFailed,
  signInSuccess,
  signOutSuccess,
  signUpFailed,
  userReducer,
} from "./user.slice";

const user = {
  id: "uid-1",
  displayName: "Jane",
  email: "jane@example.com",
  createdAt: "2026-01-01T00:00:00.000Z",
};

describe("userReducer", () => {
  it("starts loading and clears previous error on sign in start", () => {
    const failed = userReducer(USER_INITIAL_STATE, signInFailed("Oops"));
    const state = userReducer(
      failed,
      emailSignInStart({ email: "a@b.c", password: "secret" }),
    );

    expect(state.isLoading).toBe(true);
    expect(state.error).toBeNull();
  });

  it("stores the user on sign in success", () => {
    const state = userReducer(USER_INITIAL_STATE, signInSuccess(user));
    expect(state).toEqual({ currentUser: user, isLoading: false, error: null });
  });

  it("tags errors with the context they came from", () => {
    expect(userReducer(USER_INITIAL_STATE, signInFailed("A")).error).toEqual({
      context: "signIn",
      message: "A",
    });
    expect(userReducer(USER_INITIAL_STATE, signUpFailed("B")).error).toEqual({
      context: "signUp",
      message: "B",
    });
  });

  it("clears the user on sign out", () => {
    const signedIn = userReducer(USER_INITIAL_STATE, signInSuccess(user));
    expect(userReducer(signedIn, signOutSuccess()).currentUser).toBeNull();
  });

  it("clears the error", () => {
    const failed = userReducer(USER_INITIAL_STATE, signInFailed("A"));
    expect(userReducer(failed, clearUserError()).error).toBeNull();
  });
});
