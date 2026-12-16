import type { Dish } from '@/types/dish.types';
import type { CartItems, CartItem, CartSummary } from '@/types/cart.types';
import { getLocalStorage, setLocalStorage } from '@/utils/storage';
import { BILLING_CONFIG } from '@/constant/billing';

const CART_STORAGE_KEY = 'cart_items';
const cartItems: CartItems = getLocalStorage<CartItems>(CART_STORAGE_KEY, {
  items: [],
  note: '',
});

export const cartStore = {
  getItems(): CartItem[] {
    return cartItems.items;
  },

  hasItem(dishId: string): boolean {
    return cartItems.items.some((item) => item.menuItemId === dishId);
  },

  getSubtotalById(dishId: string): number {
    let subtotal = 0;
    for (const item of cartItems.items) {
      if (item.menuItemId === dishId) {
        subtotal += item.quantity * Number(item.unitPrice);
        break;
      }
    }
    return subtotal;
  },

  updateQuantity(action: string, dishId: string): number {
    const ACTION_CONFIG: Record<string, number> = {
      increase: 1,
      decrease: -1,
    };

    let qty = 0;
    for (const item of cartItems.items) {
      if (item.menuItemId === dishId) {
        item.quantity += ACTION_CONFIG[action] ?? 0;
        qty = item.quantity;
        break;
      }
    }

    setLocalStorage(CART_STORAGE_KEY, cartItems);
    return qty;
  },

  addItem({ id, name, price, imageUrl }: Dish): void {
    if (this.hasItem(id)) {
      this.updateQuantity('increase', id);
      return;
    }

    const newItem: CartItem = {
      menuItemId: id,
      quantity: 1,
      name,
      unitPrice: price,
      imageUrl,
    };
    cartItems.items.push(newItem);
    setLocalStorage(CART_STORAGE_KEY, cartItems);
  },

  removeItem(dishId: string): void {
    cartItems.items = cartItems.items.filter((item) => item.menuItemId !== dishId);
    setLocalStorage(CART_STORAGE_KEY, cartItems);
  },

  clear() {
    cartItems.items = [];
    setLocalStorage(CART_STORAGE_KEY, cartItems);
  },

  getTotalItems() {
    return cartItems.items.reduce((total, item) => total + item.quantity, 0);
  },

  getSubtotal() {
    return cartItems.items.reduce((total, item) => total + item.quantity * Number(item.unitPrice), 0);
  },

  getSummary(): CartSummary {
    const { SERVICE_FEE_PERCENT, VAT_PERCENT, DISCOUNT_PERCENT } = BILLING_CONFIG;
    const SERVICE_FEE_RATE = SERVICE_FEE_PERCENT / 100;
    const VAT_RATE = VAT_PERCENT / 100;
    const DISCOUNT_RATE = DISCOUNT_PERCENT / 100;

    const subtotal = this.getSubtotal();
    const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE);
    const vat = Math.round((subtotal + serviceFee) * VAT_RATE);
    const discountAmount = Math.round((subtotal + serviceFee + vat) * DISCOUNT_RATE);
    return {
      cartTotalItems: this.getTotalItems(),
      subtotal,
      serviceFee,
      vat,
      discountAmount,
      grandTotal: subtotal + serviceFee + vat - discountAmount,
    };
  },
};
