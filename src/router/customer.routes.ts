import type Navigo from 'navigo';
import { mountMenuPage } from '../features/customer/menu/menu.page';

export function registerCustomerRoutes(router: Navigo, root: HTMLElement): void {
  router.on('/menu', () => {
    void mountMenuPage(root);
  });
}
