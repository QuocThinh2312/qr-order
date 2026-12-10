export const DISH_TAG_KEYS = ['vegetarian', 'bestseller', 'chef_recommend', 'spicy', 'new'] as const;

export type DishTag = (typeof DISH_TAG_KEYS)[number];
export type MenuFilterTag = 'all' | DishTag;

export const FOOD_TAG_LABELS: Record<MenuFilterTag, string> = {
  all: 'Tất cả',
  vegetarian: 'Healthy 🥬',
  bestseller: 'Best Seller 🔥',
  chef_recommend: 'Suggest ✅',
  spicy: 'Cay vừa 🌶️',
  new: 'Món mới ✨',
};

export const FOOD_TAG_BG_COLORS: Record<DishTag, string> = {
  vegetarian: 'bg-[#E5F3E5]',
  bestseller: 'bg-[#FCE8D5]',
  chef_recommend: 'bg-[#E8EDFA]',
  spicy: 'bg-[#ffdad6]',
  new: 'bg-[#F2E8FA]',
};

export function isDishTag(tag: string): tag is DishTag {
  return DISH_TAG_KEYS.some((key) => key === tag);
}

export function isMenuFilterTag(tag: string): tag is MenuFilterTag {
  return tag === 'all' || isDishTag(tag);
}
