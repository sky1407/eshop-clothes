import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { UserData } from "../../utils/firebase/firebase.utils";

export type UserErrorContext = "signIn" | "signUp" | "signOut";

export type UserError = {
  context: UserErrorContext;
  message: string;
};

export type UserState = {
  currentUser: UserData | null;
  isLoading: boolean;
  error: UserError | null;
};

export const USER_INITIAL_STATE: UserState = {
  currentUser: null,
  isLoading: false,
  error: null,
};

export type EmailSignInPayload = {
  email: string;
  password: string;
};

export type SignUpPayload = EmailSignInPayload & {
  displayName: string;
};

const startLoading = (state: UserState) => {
  state.isLoading = true;
  state.error = null;
};

const failWith =
  (context: UserErrorContext) =>
  (state: UserState, action: PayloadAction<string>) => {
    state.isLoading = false;
    state.error = { context, message: action.payload };
  };

const userSlice = createSlice({
  name: "user",
  initialState: USER_INITIAL_STATE,
  reducers: {
    checkUserSession() {},
    googleSignInStart: startLoading,
    emailSignInStart: {
      reducer: startLoading,
      prepare: (payload: EmailSignInPayload) => ({ payload }),
    },
    signUpStart: {
      reducer: startLoading,
      prepare: (payload: SignUpPayload) => ({ payload }),
    },
    signInSuccess(state, action: PayloadAction<UserData>) {
      state.currentUser = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    signInFailed: failWith("signIn"),
    signUpFailed: failWith("signUp"),
    signOutStart: startLoading,
    signOutSuccess(state) {
      state.currentUser = null;
      state.isLoading = false;
      state.error = null;
    },
    signOutFailed: failWith("signOut"),
    clearUserError(state) {
      state.error = null;
    },
  },
});

export const {
  checkUserSession,
  googleSignInStart,
  emailSignInStart,
  signUpStart,
  signInSuccess,
  signInFailed,
  signUpFailed,
  signOutStart,
  signOutSuccess,
  signOutFailed,
  clearUserError,
} = userSlice.actions;

export const userReducer = userSlice.reducer;
