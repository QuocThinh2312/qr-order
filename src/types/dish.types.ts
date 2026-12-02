export interface DishDto {
  name: string;
  slug: string;
  description: string;
  price: number;
  image: {
    url: string;
  };
  tags: string[];
  isAvailable: boolean;
} 

export interface Dish {
  name: string;
  slug: string;
  desc: string;
  categoryName: string;
  price: number;
  imageUrl: string;
  tags: string[];
  isAvailable: boolean;
}

export interface CategoryDto {
  name: string;
  slug: string;
  description: string;
  icon: string;
  image: {
    url: string;
  };
  items: DishDto[];
}

export interface Category {
  name: string;
  slug: string;
  desc: string;
  icon: string;
  imageUrl: string;
}

export interface MenuApiDataDto {
  categories: CategoryDto[];
  totalItems: number;
}
