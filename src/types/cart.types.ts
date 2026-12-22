export interface CartItems {
  items: CartItem[];
  note: string;
}

export interface CartItem {
  menuItemId: string;
  quantity: number;
  note: string;
  name?: string;
  unitPrice?: number;
  imageUrl?: string;
  optionIds?: string[];
}

export interface CartSummary {
  cartItems: CartItems;
  cartTotalItems: number;
  kitchenNote: string;
  subtotal: number;
  serviceCharge: number;
  vat: number;
  discountAmount: number;
  grandTotal: number;
}
