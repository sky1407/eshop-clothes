export const MIN_PASSWORD_LENGTH = 6;

export const defaultSignUpFields = {
  displayName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export type SignUpFields = typeof defaultSignUpFields;

export const validateSignUp = ({
  displayName,
  password,
  confirmPassword,
}: SignUpFields): string | null => {
  if (!displayName.trim()) return "Please enter your name.";
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Password should be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (password !== confirmPassword) return "Passwords do not match.";
  return null;
};
