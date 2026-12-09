import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "../store";

const selectUserReducer = (state: RootState) => state.user;

export const selectCurrentUser = createSelector(
  [selectUserReducer],
  (user) => user.currentUser,
);

export const selectUserIsLoading = createSelector(
  [selectUserReducer],
  (user) => user.isLoading,
);

export const selectUserError = createSelector(
  [selectUserReducer],
  (user) => user.error,
);
