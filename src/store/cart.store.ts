import type { Dish } from '@/types/dish.types';
import type { CartItems, CartItem, CartSummary } from '@/types/cart.types';
import { getLocalStorage, setLocalStorage } from '@/utils/storage';
import { BILLING_CONFIG } from '@/constants/billing.constants';
import { STORAGE_KEYS } from '@/constants/storage.constants';

const cartItems = getLocalStorage<CartItems>(STORAGE_KEYS.CART, {
  items: [],
  note: '',
});

type CartListener = (cartSummary: CartSummary) => void;
const listeners = new Set<CartListener>();

function persistAndNotify(): void {
  setLocalStorage(STORAGE_KEYS.CART, cartItems);
  const cartSummary = cartStore.getSummary();
  listeners.forEach((listener) => {
    listener(cartSummary);
  });
}

export const cartStore = {
  subscribe(listener: CartListener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  saveItemNote(dishId: string, note: string): void {
    for (const item of cartItems.items) {
      if (item.menuItemId === dishId) {
        item.note = note;
        break;
      }
    }
    persistAndNotify();
  },

  saveKitchenNote(note: string): void {
    cartItems.note = note;
    persistAndNotify();
  },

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

  getQuantityById(dishId: string): number {
    let qty = 0;
    for (const item of cartItems.items) {
      if (item.menuItemId === dishId) {
        qty = item.quantity;
        break;
      }
    }
    return qty;
  },

  updateQuantity(action: 'increase' | 'decrease', dishId: string): void {
    for (const item of cartItems.items) {
      if (item.menuItemId === dishId) {
        item.quantity += action === 'increase' ? 1 : -1;

        if (item.quantity <= 0) {
          this.removeItem(dishId);
        }
        break;
      }
    }
    persistAndNotify();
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
      note: '',
    };
    cartItems.items.push(newItem);
    persistAndNotify();
  },

  removeItem(dishId: string): void {
    cartItems.items = cartItems.items.filter((item) => item.menuItemId !== dishId);
    persistAndNotify();
  },

  clear() {
    cartItems.items = [];
    cartItems.note = '';
    persistAndNotify();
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
    const serviceCharge = Math.round(subtotal * SERVICE_FEE_RATE);
    const vat = Math.round((subtotal + serviceCharge) * VAT_RATE);
    const discountAmount = Math.round((subtotal + serviceCharge + vat) * DISCOUNT_RATE);
    return {
      cartItems,
      cartTotalItems: this.getTotalItems(),
      kitchenNote: cartItems.note,
      subtotal,
      serviceCharge,
      vat,
      discountAmount,
      grandTotal: subtotal + serviceCharge + vat - discountAmount,
    };
  },
};
