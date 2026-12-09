import { useParams } from "react-router";

import ProductCard from "../../components/product-card/product-card.component";
import { selectCategoriesMap } from "../../store/categories/category.selector";
import { useAppSelector } from "../../store/hooks";

import { CategoryContainer, CategoryTitle, NotFound } from "./category.styles";

const Category = () => {
  const { category = "" } = useParams<{ category: string }>();
  const categoriesMap = useAppSelector(selectCategoriesMap);
  const products = categoriesMap[category.toLowerCase()];

  if (!products) {
    return <NotFound>Category &quot;{category}&quot; was not found.</NotFound>;
  }

  return (
    <>
      <CategoryTitle>{category.toUpperCase()}</CategoryTitle>
      <CategoryContainer>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </CategoryContainer>
    </>
  );
};

export default Category;
