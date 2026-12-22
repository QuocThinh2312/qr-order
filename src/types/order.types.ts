export interface Order {
  id: string;
  orderNumber: string;
  businessDate: Date;
  sessionId: string;
  tableId: string;
  status: string;
  canCancel: boolean;
  items: Item[];
  note: string;
  subtotal: number;
  totals: Totals;
  statusHistory: StatusHistory[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Item {
  id: string;
  menuItemId: string;
  nameSnapshot: string;
  priceSnapshot: number;
  quantity: number;
  selectedOptions: SelectedOption[];
  unitPrice: number;
  lineTotal: number;
  note: string;
  itemStatus: string;
  cancelReason: string;
}

export interface SelectedOption {
  groupId: string;
  groupName: string;
  optionId: string;
  optionName: string;
  priceDelta: number;
}

export interface StatusHistory {
  status: string;
  at: Date;
  by: string;
  note: string;
}

export interface Totals {
  currency: string;
  subtotal: number;
  serviceChargePercent: number;
  serviceCharge: number;
  vatPercent: number;
  vatAmount: number;
  total: number;
}
