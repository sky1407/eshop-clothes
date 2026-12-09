import type { PayloadAction } from "@reduxjs/toolkit";
import type { User, UserCredential } from "firebase/auth";
import { all, call, put, takeLatest } from "redux-saga/effects";

import { getErrorMessage } from "../../utils/error/error.utils";
import {
  createAuthUserWithEmailAndPassword,
  createUserDocumentFromAuth,
  getCurrentUser,
  signInAuthUserWithEmailAndPassword,
  signInWithGooglePopup,
  signOutUser,
  type AdditionalInformation,
  type UserData,
} from "../../utils/firebase/firebase.utils";
import {
  checkUserSession,
  emailSignInStart,
  googleSignInStart,
  signInFailed,
  signInSuccess,
  signOutFailed,
  signOutStart,
  signOutSuccess,
  signUpFailed,
  signUpStart,
  type EmailSignInPayload,
  type SignUpPayload,
} from "./user.slice";

export function* getSnapshotFromUserAuth(
  userAuth: User,
  additionalDetails?: AdditionalInformation,
) {
  const userData: UserData = yield call(
    createUserDocumentFromAuth,
    userAuth,
    additionalDetails,
  );
  yield put(signInSuccess(userData));
}

export function* isUserAuthenticated() {
  try {
    const userAuth: User | null = yield call(getCurrentUser);
    if (!userAuth) return;
    yield call(getSnapshotFromUserAuth, userAuth);
  } catch (error) {
    yield put(signInFailed(getErrorMessage(error)));
  }
}

export function* signInWithGoogle() {
  try {
    const { user }: UserCredential = yield call(signInWithGooglePopup);
    yield call(getSnapshotFromUserAuth, user);
  } catch (error) {
    yield put(signInFailed(getErrorMessage(error)));
  }
}

export function* signInWithEmail({
  payload: { email, password },
}: PayloadAction<EmailSignInPayload>) {
  try {
    const { user }: UserCredential = yield call(
      signInAuthUserWithEmailAndPassword,
      email,
      password,
    );
    yield call(getSnapshotFromUserAuth, user);
  } catch (error) {
    yield put(signInFailed(getErrorMessage(error)));
  }
}

export function* signUp({
  payload: { email, password, displayName },
}: PayloadAction<SignUpPayload>) {
  try {
    const { user }: UserCredential = yield call(
      createAuthUserWithEmailAndPassword,
      email,
      password,
    );
    yield call(getSnapshotFromUserAuth, user, { displayName });
  } catch (error) {
    yield put(signUpFailed(getErrorMessage(error)));
  }
}

export function* signOut() {
  try {
    yield call(signOutUser);
    yield put(signOutSuccess());
  } catch (error) {
    yield put(signOutFailed(getErrorMessage(error)));
  }
}

export function* onCheckUserSession() {
  yield takeLatest(checkUserSession.type, isUserAuthenticated);
}

export function* onGoogleSignInStart() {
  yield takeLatest(googleSignInStart.type, signInWithGoogle);
}

export function* onEmailSignInStart() {
  yield takeLatest(emailSignInStart.type, signInWithEmail);
}

export function* onSignUpStart() {
  yield takeLatest(signUpStart.type, signUp);
}

export function* onSignOutStart() {
  yield takeLatest(signOutStart.type, signOut);
}

export function* userSagas() {
  yield all([
    call(onCheckUserSession),
    call(onGoogleSignInStart),
    call(onEmailSignInStart),
    call(onSignUpStart),
    call(onSignOutStart),
  ]);
}
