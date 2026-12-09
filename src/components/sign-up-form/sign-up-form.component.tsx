import { useState, type ChangeEvent, type FormEvent } from "react";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  selectUserError,
  selectUserIsLoading,
} from "../../store/user/user.selector";
import { signUpStart } from "../../store/user/user.slice";
import Button from "../button/button.component";
import FormInput from "../form-input/form-input.component";
import { ErrorMessage } from "../sign-in-form/sign-in-form.styles";

import { SignUpContainer } from "./sign-up-form.styles";
import {
  MIN_PASSWORD_LENGTH,
  defaultSignUpFields,
  validateSignUp,
} from "./sign-up-form.utils";

const SignUpForm = () => {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectUserIsLoading);
  const error = useAppSelector(selectUserError);
  const [formFields, setFormFields] = useState(defaultSignUpFields);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { displayName, email, password, confirmPassword } = formFields;

  const errorMessage =
    validationError ?? (error?.context === "signUp" ? error.message : null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationResult = validateSignUp(formFields);
    setValidationError(validationResult);
    if (validationResult) return;

    setIsSubmitting(true);
    dispatch(
      signUpStart({
        email: email.trim(),
        password,
        displayName: displayName.trim(),
      }),
    );
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormFields({ ...formFields, [name]: value });
  };

  return (
    <SignUpContainer>
      <h2>Don&apos;t have an account?</h2>
      <span>Sign up with your email and password</span>
      <form onSubmit={handleSubmit}>
        <FormInput
          label="Display Name"
          type="text"
          required
          autoComplete="name"
          maxLength={50}
          onChange={handleChange}
          name="displayName"
          value={displayName}
        />
        <FormInput
          label="Email"
          type="email"
          required
          autoComplete="email"
          onChange={handleChange}
          name="email"
          value={email}
        />
        <FormInput
          label="Password"
          type="password"
          required
          autoComplete="new-password"
          minLength={MIN_PASSWORD_LENGTH}
          onChange={handleChange}
          name="password"
          value={password}
        />
        <FormInput
          label="Confirm Password"
          type="password"
          required
          autoComplete="new-password"
          onChange={handleChange}
          name="confirmPassword"
          value={confirmPassword}
        />
        {errorMessage && <ErrorMessage role="alert">{errorMessage}</ErrorMessage>}
        <Button
          type="submit"
          isLoading={isLoading && isSubmitting}
          disabled={isLoading}
        >
          Sign Up
        </Button>
      </form>
    </SignUpContainer>
  );
};

export default SignUpForm;
