export interface CartItems {
  items: CartItem[];
  note?: string;
}

export interface CartItem {
  menuItemId: string;
  quantity: number;
  optionIds?: string[];
  note?: string;
}
