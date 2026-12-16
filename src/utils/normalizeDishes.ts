import type { Dish, DishDto } from '@/types/dish.types';
import type { MenuData } from '@/features/customer/menu/menu.types';
import { isMenuFilterTag, type MenuFilterTag } from './menuFilters';

const dishTags = new Set<MenuFilterTag>(['all']);
const categoryDishesMap: Record<string, Dish[]> = {};
const categoryNameById: Record<string, string> = {};

export function normalizeDishes(items: DishDto[]): MenuData {
  items.forEach((item) => {
    const { id, name } = item.category;
    categoryNameById[id] = name;

    const newItem = normalizeDish(item);
    (categoryDishesMap[id] ??= []).push(newItem);
  });
  return { dishTags, categoryDishesMap, categoryNameById };
}

function normalizeDish(item: DishDto): Dish {
  const {
    description: desc,
    image: { url: imageUrl },
    tags,
    ...rest
  } = item;

  tags.forEach((tag) => {
    if (!isMenuFilterTag(tag)) {
      return;
    }
    dishTags.add(tag);
  });

  return { desc, imageUrl, tags, ...rest };
}
