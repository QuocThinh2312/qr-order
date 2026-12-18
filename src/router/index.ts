import Navigo from 'navigo';
import { registerCustomerRoutes } from './customer.routes';

export const router = new Navigo('/');

export function initRouter(root: HTMLElement): void {
  registerCustomerRoutes(router, root);

  router.notFound(() => {
    root.innerHTML = `<div class="p-6 text-center text-lg">404 - Không tìm thấy trang</div>`;
  });

  router.resolve();
}
