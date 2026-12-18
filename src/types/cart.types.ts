export interface CartItems {
  items: CartItem[];
  note?: string;
}

export interface CartItem {
  menuItemId: string;
  quantity: number;
  name?: string;
  unitPrice?: number;
  imageUrl?: string;
  optionIds?: string[];
  note?: string;
}

export interface CartSummary {
  items: CartItem[];
  cartTotalItems: number;
  kitchenNote: string;
  subtotal: number;
  serviceFee: number;
  vat: number;
  discountAmount: number;
  grandTotal: number;
}
