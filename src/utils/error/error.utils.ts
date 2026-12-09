const FIREBASE_ERROR_MESSAGES: Record<string, string> = {
  "auth/email-already-in-use": "This email is already registered.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/weak-password": "Password should be at least 6 characters.",
  "auth/invalid-credential": "Incorrect email or password.",
  "auth/wrong-password": "Incorrect email or password.",
  "auth/user-not-found": "No account found for this email.",
  "auth/too-many-requests": "Too many attempts. Please try again later.",
  "auth/popup-closed-by-user": "The sign-in popup was closed.",
  "auth/cancelled-popup-request": "The sign-in popup was closed.",
  "auth/network-request-failed": "Network error. Check your connection.",
  "permission-denied": "You don't have permission to perform this action.",
  unavailable: "The service is unavailable. Please try again later.",
};

const hasStringProperty = <K extends string>(
  value: unknown,
  key: K,
): value is Record<K, string> =>
  typeof value === "object" &&
  value !== null &&
  key in value &&
  typeof (value as Record<K, unknown>)[key] === "string";

export const getErrorCode = (error: unknown): string | null =>
  hasStringProperty(error, "code") ? error.code : null;

export const getErrorMessage = (error: unknown): string => {
  const code = getErrorCode(error);
  if (code && FIREBASE_ERROR_MESSAGES[code]) {
    return FIREBASE_ERROR_MESSAGES[code];
  }
  if (hasStringProperty(error, "message") && error.message) {
    return error.message;
  }
  return "Something went wrong. Please try again.";
};
