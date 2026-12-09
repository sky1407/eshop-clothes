import { useState, type ChangeEvent, type FormEvent } from "react";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  selectUserError,
  selectUserIsLoading,
} from "../../store/user/user.selector";
import {
  emailSignInStart,
  googleSignInStart,
} from "../../store/user/user.slice";
import Button from "../button/button.component";
import { BUTTON_TYPE_CLASSES } from "../button/button.types";
import FormInput from "../form-input/form-input.component";

import {
  ButtonsContainer,
  ErrorMessage,
  SignInContainer,
} from "./sign-in-form.styles";

const defaultFormFields = {
  email: "",
  password: "",
};

type PendingAction = "email" | "google" | null;

const SignInForm = () => {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectUserIsLoading);
  const error = useAppSelector(selectUserError);
  const [formFields, setFormFields] = useState(defaultFormFields);
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const { email, password } = formFields;

  const activeAction = isLoading ? pendingAction : null;
  const errorMessage = error?.context === "signIn" ? error.message : null;

  const signInWithGoogle = () => {
    setPendingAction("google");
    dispatch(googleSignInStart());
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPendingAction("email");
    dispatch(emailSignInStart({ email: email.trim(), password }));
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormFields({ ...formFields, [name]: value });
  };

  return (
    <SignInContainer>
      <h2>Already have an account?</h2>
      <span>Sign in with your email and password</span>
      <form onSubmit={handleSubmit}>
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
          autoComplete="current-password"
          onChange={handleChange}
          name="password"
          value={password}
        />
        {errorMessage && <ErrorMessage role="alert">{errorMessage}</ErrorMessage>}
        <ButtonsContainer>
          <Button
            type="submit"
            isLoading={activeAction === "email"}
            disabled={isLoading}
          >
            Sign In
          </Button>
          <Button
            type="button"
            buttonType={BUTTON_TYPE_CLASSES.google}
            onClick={signInWithGoogle}
            isLoading={activeAction === "google"}
            disabled={isLoading}
          >
            Google sign in
          </Button>
        </ButtonsContainer>
      </form>
    </SignInContainer>
  );
};

export default SignInForm;
