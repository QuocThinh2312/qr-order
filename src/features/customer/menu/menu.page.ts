import menuApi from '../../../api/menu.api';
import {
  getSearchFormHTML,
  getPromotionBannerHTML,
  createMenuFilters,
  createMenuList,
  createTablist,
} from './menu.view';
import { mountCustomerLayout } from '../../../layouts/customer.layout';
import { updateActiveBottomNav } from '../../../components/customer/bottom-nav';
import { createFloatingCart } from '../../../components/customer/floating-cart';
import type { MenuApiDataDto } from '../../../types/dish.types';
import { normalizeDishData, foodTags, categoryNames } from '../../../utils/normalizeDishData';

export async function mountMenuPage(root: HTMLElement): Promise<void> {
  const mainEl = mountCustomerLayout(root);
  updateActiveBottomNav(root, '/menu');

  mainEl.innerHTML += getSearchFormHTML();
  mainEl.innerHTML += getPromotionBannerHTML(20);

  const data = await menuApi.getAll<MenuApiDataDto>();
  const dishes = normalizeDishData(data.categories);

  mainEl.append(createMenuFilters(foodTags));
  mainEl.append(createTablist(categoryNames));
  mainEl.append(createMenuList(dishes));
  mainEl.append(createFloatingCart(10, 20, 123456));
}
