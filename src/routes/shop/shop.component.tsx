import { useEffect } from "react";
import { Route, Routes } from "react-router";

import Spinner from "../../components/spinner/spinner.component";
import {
  selectCategories,
  selectCategoriesError,
  selectCategoriesIsLoading,
} from "../../store/categories/category.selector";
import { fetchCategoriesStart } from "../../store/categories/category.slice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import CategoriesPreview from "../categories-preview/categories-preview.component";
import Category from "../category/category.component";

import { ErrorContainer } from "./shop.styles";

const Shop = () => {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectCategoriesIsLoading);
  const error = useAppSelector(selectCategoriesError);
  const hasCategories = useAppSelector(selectCategories).length > 0;

  useEffect(() => {
    if (!hasCategories) dispatch(fetchCategoriesStart());
  }, [dispatch, hasCategories]);

  if (isLoading) return <Spinner />;

  if (error) {
    return (
      <ErrorContainer role="alert">
        <h2>We couldn&apos;t load the shop.</h2>
        <p>{error}</p>
        <button type="button" onClick={() => dispatch(fetchCategoriesStart())}>
          Try again
        </button>
      </ErrorContainer>
    );
  }

  return (
    <Routes>
      <Route index element={<CategoriesPreview />} />
      <Route path=":category" element={<Category />} />
    </Routes>
  );
};

export default Shop;
