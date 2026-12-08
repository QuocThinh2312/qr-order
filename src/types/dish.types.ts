export interface MenuApiData {
  categories: CategoryDto[];
  totalItems: number;
}

export interface MenuData {
  FOOD_TAGS: Set<string>;
  CATEGORY_DISHES_MAP: Record<string, Dish[]>;
}

export interface CategoryDto {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image: Image;
  items: DishDto[];
}

export interface Category {
  id: string;
  name: string;
}

export interface Image {
  url: string;
}

export interface DishDto {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  price: number;
  originalPrice: number | null;
  discountPercent: number | null;
  image: Image;
  tags: string[];
  isAvailable: boolean;
  preparationTimeMinutes: number;
  optionGroups: OptionGroup[];
}

export interface Dish {
  id: string;
  name: string;
  slug: string;
  desc: string;
  categoryId: string;
  price: number;
  originalPrice: number | null;
  discountPercent: number | null;
  imageUrl: string;
  tags: string[];
  isAvailable: boolean;
  preparationTimeMinutes: number;
  optionGroups: OptionGroup[];
}

export interface OptionGroup {
  id: string;
  name: string;
  required: boolean;
  maxSelect: number;
  options: Option[];
}

export interface Option {
  id: string;
  name: string;
  priceDelta: number;
}
