import type { Dish } from '@/types/dish.types';
import type { CartItems, CartItem } from '@/types/cart.types';
import { getLocalStorage, setLocalStorage } from '@/utils/storage';

const CART_STORAGE_KEY = 'cart_items';
const cartItems: CartItems = getLocalStorage<CartItems>(CART_STORAGE_KEY, {
  items: [],
  note: '',
});

export const cartStore = {
  hasItem(dishId: string): boolean {
    return cartItems.items.some((item) => item.menuItemId === dishId);
  },

  updateQuantity(dishId: string): void {
    for (const item of cartItems.items) {
      if (item.menuItemId === dishId) {
        ++item.quantity;
        break;
      }
    }
    setLocalStorage(CART_STORAGE_KEY, cartItems);
  },

  addItem(dishId: string): void {
    if (this.hasItem(dishId)) {
      this.updateQuantity(dishId);
      return;
    }

    const newItem: CartItem = { menuItemId: dishId, quantity: 1 };
    cartItems.items.push(newItem);
    setLocalStorage(CART_STORAGE_KEY, cartItems);
  },

  removeItem(dishId: string): void {
    cartItems.items.filter((item) => item.menuItemId !== dishId);
    setLocalStorage(CART_STORAGE_KEY, cartItems);
  },

  clear() {
    cartItems.items = [];
    setLocalStorage(CART_STORAGE_KEY, cartItems);
  },

  getTotalItems() {
    return cartItems.items.reduce((total, item) => total + item.quantity, 0);
  },

  getTotalPrice(categoryDishesMap: Record<string, Dish[]>) {
    let totalPrice = 0;

    cartItems.items.forEach((item) => {
      Object.keys(categoryDishesMap).forEach((categoryId) => {
        categoryDishesMap[categoryId]?.forEach((dish) => {
          if (dish.id === item.menuItemId) {
            totalPrice += dish.price * item.quantity;
          }
        });
      });
    });

    return totalPrice;
  },
};
