import { getLocalStorage } from '@/utils/storage';
import { STORAGE_KEYS } from '@/constants/storage.constants';
import type { Restaurant } from '@/types/restaurant.types';
import type { Table } from '@/types/table.types';

export function getRestaurantInfo(): Restaurant {
  const RESTAURANT_FALLBACK = { name: 'TNT Kitchen', slogan: 'Taste Now, Together' };
  const restaurant = getLocalStorage(STORAGE_KEYS.RESTAURANT_INFO, RESTAURANT_FALLBACK as Restaurant);
  return restaurant;
}

export function getTableInfo(): Table {
  const TABLE_FALLBACK = { name: 'Bàn 20', area: { name: 'Khu vực 1' } };
  const table = getLocalStorage(STORAGE_KEYS.TABLE_INFO, TABLE_FALLBACK as Table);
  return table;
}
