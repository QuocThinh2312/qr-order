import type { CategoryDto, Dish } from '../types/dish.types';

export let foodTags: string[];
export let categoryNames: string[];

export function normalizeDishData(categories: CategoryDto[]): Dish[] {
  const dishes: Dish[] = [];
  const foodTagsSet: Set<string> = new Set();
  const categoryNamesSet: Set<string> = new Set();

  categories.forEach((category) => {
    category.items.forEach((item) => {
      const {
        name,
        slug,
        description: desc,
        price,
        image: { url },
        tags,
        isAvailable,
      } = item;

      const newItem: Dish = { name, slug, desc, price, imageUrl: url, categoryName: category.name, tags, isAvailable };
      dishes.push(newItem);

      categoryNamesSet.add(category.name);
      tags.forEach((tag) => {
        foodTagsSet.add(tag);
      });
    });
  });

  foodTags = ['all', ...foodTagsSet];
  categoryNames = [...categoryNamesSet];

  return dishes;
}
