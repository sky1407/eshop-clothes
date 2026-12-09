import type { ShopCategory, ShopItem } from "../../../shared/shop-data";

export type CategoryItem = ShopItem;

export type Category = ShopCategory;

export type CategoryMap = Record<string, CategoryItem[]>;
