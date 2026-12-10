import type { Dish } from '@/types/dish.types';
import type { MenuFilterTag } from '@/utils/menu-filters';

export interface MenuData {
  dishTags: Set<MenuFilterTag>;
  categoryDishesMap: Record<string, Dish[]>;
  categoryNameById: Record<string, string>;
}

export interface MenuFilterState {
  activeTag: MenuFilterTag;
  keyword: string;
  activeCategoryId: string;
}
