import { addItemToCart } from "../../store/cart/cart.slice";
import type { CategoryItem } from "../../store/categories/category.types";
import { useAppDispatch } from "../../store/hooks";
import Button from "../button/button.component";
import { BUTTON_TYPE_CLASSES } from "../button/button.types";

import { Footer, Name, Price, ProductCardContainer } from "./product-card.styles";

type ProductCardProps = {
  product: CategoryItem;
};

const ProductCard = ({ product }: ProductCardProps) => {
  const { name, price, imageUrl } = product;
  const dispatch = useAppDispatch();

  return (
    <ProductCardContainer>
      <img src={imageUrl} alt={name} loading="lazy" />
      <Footer>
        <Name>{name}</Name>
        <Price>${price}</Price>
      </Footer>
      <Button
        type="button"
        buttonType={BUTTON_TYPE_CLASSES.inverted}
        onClick={() => dispatch(addItemToCart(product))}
        aria-label={`Add ${name} to cart`}
      >
        Add to cart
      </Button>
    </ProductCardContainer>
  );
};

export default ProductCard;
