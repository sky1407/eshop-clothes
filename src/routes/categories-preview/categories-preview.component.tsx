import CategoryPreview from "../../components/category-preview/category-preview.component";
import { selectCategoriesMap } from "../../store/categories/category.selector";
import { useAppSelector } from "../../store/hooks";

const CategoriesPreview = () => {
  const categoriesMap = useAppSelector(selectCategoriesMap);

  return (
    <>
      {Object.entries(categoriesMap).map(([title, products]) => (
        <CategoryPreview key={title} title={title} products={products} />
      ))}
    </>
  );
};

export default CategoriesPreview;
