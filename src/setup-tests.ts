import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

vi.mock("./utils/firebase/firebase.utils", () => ({
  auth: {},
  db: {},
  signInWithGooglePopup: vi.fn(),
  getCategoriesAndDocuments: vi.fn(),
  createUserDocumentFromAuth: vi.fn(),
  createAuthUserWithEmailAndPassword: vi.fn(),
  signInAuthUserWithEmailAndPassword: vi.fn(),
  signOutUser: vi.fn(),
  getCurrentUser: vi.fn().mockResolvedValue(null),
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
