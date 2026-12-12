import type Navigo from 'navigo';
import { mountMenuPage } from '@/features/customer/menu/menu.page';
import { mountCartPage } from '@/features/customer/cart/cart.page';

export function registerCustomerRoutes(router: Navigo, root: HTMLElement): void {
  router.on('/menu', () => {
    mountMenuPage(root);
  });

  router.on('/cart', () => {
    mountCartPage(root);
  });
}
