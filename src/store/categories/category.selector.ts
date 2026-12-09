import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "../store";
import type { CategoryMap } from "./category.types";

const selectCategoryReducer = (state: RootState) => state.categories;

export const selectCategories = createSelector(
  [selectCategoryReducer],
  (categoriesSlice) => categoriesSlice.categories,
);

export const selectCategoriesMap = createSelector(
  [selectCategories],
  (categories): CategoryMap =>
    categories.reduce<CategoryMap>((acc, { title, items }) => {
      acc[title.toLowerCase()] = items;
      return acc;
    }, {}),
);

export const selectCategoriesIsLoading = createSelector(
  [selectCategoryReducer],
  (categoriesSlice) => categoriesSlice.isLoading,
);

export const selectCategoriesError = createSelector(
  [selectCategoryReducer],
  (categoriesSlice) => categoriesSlice.error,
);
