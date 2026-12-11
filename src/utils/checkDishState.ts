import { type MenuData } from '@/features/customer/menu/menu.types';

export function isDishAvailable(dishId: string, categoryId: string, menuData: MenuData): boolean {
  const { categoryDishesMap } = menuData;
  const dishes = categoryDishesMap[categoryId] ?? [];
  return Boolean(dishes.find((dish) => dish.id === dishId)?.isAvailable);
}
