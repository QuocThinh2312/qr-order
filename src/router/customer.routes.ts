import type Navigo from 'navigo';
import { mountMenuPage } from '@/features/customer/menu/menu.page';
import { mountCartPage } from '@/features/customer/cart/cart.page';
import { mountHomePage } from '@/features/customer/home/home.page';
import { ROUTES } from '@/constants/routes.constants';
import { mountTrackingPage } from '@/features/customer/tracking/tracking.page';
import { scrollToTop } from '@/utils/scrollToTop';

let cleanupPage: (() => void) | null = null;

function handleLeave(done: Function): void {
  cleanupPage?.();
  cleanupPage = null;
  done();
}

export function registerCustomerRoutes(router: Navigo, root: HTMLElement): void {
  router.on(ROUTES.HOME, () => {
    mountHomePage(root);
  });

  router.on(
    ROUTES.MENU,
    () => {
      cleanupPage = mountMenuPage(root);
    },
    {
      leave(done) {
        handleLeave(done);
      },
      after() {
        scrollToTop();
      },
    },
  );

  router.on(
    ROUTES.CART,
    () => {
      cleanupPage = mountCartPage(root);
    },
    {
      leave(done) {
        handleLeave(done);
      },
      after() {
        scrollToTop();
      },
    },
  );

  router.on(
    ROUTES.TRACKING,
    () => {
      mountTrackingPage(root);
    },
    {
      after() {
        scrollToTop();
      },
    },
  );
}
