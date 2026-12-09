import type { CategoryItem } from "../../store/categories/category.types";
import ProductCard from "../product-card/product-card.component";

import {
  CategoryPreviewContainer,
  Preview,
  Title,
} from "./category-preview.styles";

const PREVIEW_SIZE = 4;

type CategoryPreviewProps = {
  title: string;
  products: CategoryItem[];
};

const CategoryPreview = ({ title, products }: CategoryPreviewProps) => (
  <CategoryPreviewContainer>
    <h2>
      <Title to={title}>{title.toUpperCase()}</Title>
    </h2>
    <Preview>
      {products.slice(0, PREVIEW_SIZE).map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Preview>
  </CategoryPreviewContainer>
);

export default CategoryPreview;
