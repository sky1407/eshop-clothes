import type { UnknownAction } from "@reduxjs/toolkit";
import { runSaga, type Saga } from "redux-saga";
import { describe, expect, it, vi } from "vitest";

import {
  createUserDocumentFromAuth,
  getCategoriesAndDocuments,
  getCurrentUser,
  signInAuthUserWithEmailAndPassword,
  signOutUser,
} from "../utils/firebase/firebase.utils";
import { fetchCategoriesAsync } from "./categories/category.saga";
import {
  fetchCategoriesFailed,
  fetchCategoriesSuccess,
} from "./categories/category.slice";
import { isUserAuthenticated, signInWithEmail, signOut } from "./user/user.saga";
import {
  emailSignInStart,
  signInFailed,
  signInSuccess,
  signOutSuccess,
} from "./user/user.slice";

const recordSaga = async <Args extends unknown[]>(
  saga: Saga<Args>,
  ...args: Args
): Promise<UnknownAction[]> => {
  const dispatched: UnknownAction[] = [];
  await runSaga(
    { dispatch: (action: UnknownAction) => dispatched.push(action) },
    saga,
    ...args,
  ).toPromise();
  return dispatched;
};

const userData = {
  id: "uid-1",
  displayName: "Jane",
  email: "jane@example.com",
  createdAt: "2026-01-01T00:00:00.000Z",
};

describe("category saga", () => {
  it("dispatches success with fetched categories", async () => {
    const categories = [{ title: "Hats", items: [] }];
    vi.mocked(getCategoriesAndDocuments).mockResolvedValueOnce(categories);

    expect(await recordSaga(fetchCategoriesAsync)).toEqual([
      fetchCategoriesSuccess(categories),
    ]);
  });

  it("dispatches failure with a readable message", async () => {
    vi.mocked(getCategoriesAndDocuments).mockRejectedValueOnce({
      code: "permission-denied",
      message: "Missing or insufficient permissions.",
    });

    expect(await recordSaga(fetchCategoriesAsync)).toEqual([
      fetchCategoriesFailed("You don't have permission to perform this action."),
    ]);
  });
});

describe("user sagas", () => {
  it("signs in with email and stores the user document", async () => {
    const authUser = { uid: "uid-1" };
    vi.mocked(signInAuthUserWithEmailAndPassword).mockResolvedValueOnce({
      user: authUser,
    } as Awaited<ReturnType<typeof signInAuthUserWithEmailAndPassword>>);
    vi.mocked(createUserDocumentFromAuth).mockResolvedValueOnce(userData);

    const actions = await recordSaga(
      signInWithEmail,
      emailSignInStart({ email: "jane@example.com", password: "secret" }),
    );

    expect(signInAuthUserWithEmailAndPassword).toHaveBeenCalledWith(
      "jane@example.com",
      "secret",
    );
    expect(actions).toEqual([signInSuccess(userData)]);
  });

  it("maps Firebase auth errors to friendly messages", async () => {
    vi.mocked(signInAuthUserWithEmailAndPassword).mockRejectedValueOnce({
      code: "auth/invalid-credential",
    });

    const actions = await recordSaga(
      signInWithEmail,
      emailSignInStart({ email: "jane@example.com", password: "wrong" }),
    );

    expect(actions).toEqual([signInFailed("Incorrect email or password.")]);
  });

  it("does nothing when there is no active session", async () => {
    vi.mocked(getCurrentUser).mockResolvedValueOnce(null);
    expect(await recordSaga(isUserAuthenticated)).toEqual([]);
  });

  it("signs out", async () => {
    vi.mocked(signOutUser).mockResolvedValueOnce();
    expect(await recordSaga(signOut)).toEqual([signOutSuccess()]);
  });
});
