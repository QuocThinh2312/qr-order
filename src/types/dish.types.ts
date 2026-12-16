export interface MenuApiData {
  items: DishDto[];
  total: number;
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
  category: Category;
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
  category: Category;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Image {
  url: string;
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
