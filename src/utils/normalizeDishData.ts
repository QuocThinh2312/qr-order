import type { CategoryDto, Dish, DishDto } from '@/types/dish.types';
import type { MenuData } from '@/features/customer/menu/menu.types';
import { isMenuFilterTag, type MenuFilterTag } from './menu-filters';

const dishTags: Set<MenuFilterTag> = new Set(['all']);
const categoryDishesMap: Record<string, Dish[]> = {};
const categoryNameById: Record<string, string> = {};

export function normalizeCategoriesList(categories: CategoryDto[]): MenuData {
  categories.forEach(({ id, name, items }) => {
    categoryNameById[id] = name;
    const newItems = normalizeDishesList(items);
    categoryDishesMap[id] = newItems;
  });
  return { dishTags, categoryDishesMap, categoryNameById };
}

function normalizeDishesList(dishes: DishDto[]): Dish[] {
  return dishes.map((dish) => normalizeDish(dish));
}

function normalizeDish(dish: DishDto): Dish {
  const {
    description: desc,
    image: { url },
    ...rest
  } = dish;

  dish.tags.forEach((dishTag) => {
    if (!isMenuFilterTag(dishTag)) {
      return;
    }

    dishTags.add(dishTag);
  });

  return { desc, imageUrl: url, ...rest };
}
