import { useEffect } from "react";
import { Navigate } from "react-router";

import SignInForm from "../../components/sign-in-form/sign-in-form.component";
import SignUpForm from "../../components/sign-up-form/sign-up-form.component";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { selectCurrentUser } from "../../store/user/user.selector";
import { clearUserError } from "../../store/user/user.slice";

import { AuthenticationContainer } from "./authentication.styles";

const Authentication = () => {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(selectCurrentUser);

  useEffect(() => {
    dispatch(clearUserError());
  }, [dispatch]);

  if (currentUser) return <Navigate to="/" replace />;

  return (
    <AuthenticationContainer>
      <SignInForm />
      <SignUpForm />
    </AuthenticationContainer>
  );
};

export default Authentication;
