import type { Table } from './table.types';

export interface RestaurantTable {
  table: Table;
  restaurant: Restaurant;
}

export interface Restaurant {
  name: string;
  slogan: string;
  description: string;
  logo: CoverImage;
  coverImage: CoverImage;
  address: string;
  phone: string;
  email: string;
  wifi: Wifi;
  openingHours: OpeningHour[];
  currency: string;
  vatPercent: number;
  serviceChargePercent: number;
  ordering: Ordering;
  paymentMethods: string[];
  bankTransferInfo: BankTransferInfo;
  timezone: string;
  isOpenNow: boolean;
}

export interface BankTransferInfo {
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export interface CoverImage {
  url: string;
}

export interface OpeningHour {
  dayOfWeek: number;
  slots: Slot[];
}

export interface Slot {
  open: string;
  close: string;
}

export interface Ordering {
  enabled: boolean;
  requireStaffConfirm: boolean;
  allowOrderOutsideOpeningHours: boolean;
  maxItemQuantityPerOrder: number;
  canOrderNow: boolean;
}

export interface Wifi {
  ssid: string;
  password: string;
}
