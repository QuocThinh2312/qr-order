import type { CategoryDto, Dish, DishDto, MenuData } from '@/types/dish.types';

const FOOD_TAGS: Set<string> = new Set(['all']);
const CATEGORY_DISHES_MAP: Record<string, Dish[]> = {};

export function normalizeCategoriesList(categories: CategoryDto[]): MenuData {
  categories.forEach(({ name, items }) => {
    const newItems = normalizeDishesList(items);
    CATEGORY_DISHES_MAP[name] = newItems;
  });

  return { FOOD_TAGS, CATEGORY_DISHES_MAP };
}

function normalizeDish(dish: DishDto): Dish {
  const {
    description: desc,
    image: { url },
    tags,
    ...rest
  } = dish;

  tags.forEach((tag) => {
    FOOD_TAGS.add(tag);
  });

  return { desc, imageUrl: url, tags, ...rest };
}

function normalizeDishesList(dishes: DishDto[]): Dish[] {
  return dishes.map((dish) => normalizeDish(dish));
}
