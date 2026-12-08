import menuApi from '@/api/menu.api';
import {
  createSearchForm,
  createPromotionBanner,
  createMenuFilters,
  createDishList,
  createMenuListContainer,
  createTablist,
  getSkeletonHTML,
  createMenuErrorState,
} from './menu.view';
import { mountCustomerLayout } from '@/layouts/customer.layout';
import { updateActiveBottomNav } from '@/components/customer/bottom-nav';
import { createFloatingCart } from '@/components/customer/floating-cart';
import type { MenuApiData, MenuData } from '@/types/dish.types';
import { normalizeCategoriesList } from '@/utils/normalizeDishData';

export function mountMenuPage(root: HTMLElement): void {
  const mainEl = mountCustomerLayout(root);
  updateActiveBottomNav(root, '/menu');

  const containerEl = document.createElement('div');
  containerEl.className = 'flex flex-col gap-4 sm:gap-6';

  const searchForm = createSearchForm();
  const promotionBanner = createPromotionBanner(20);
  const floatingCart = createFloatingCart(10, 20, 123456);
  mainEl.append(searchForm, promotionBanner, containerEl, floatingCart);

  let menuListEl: HTMLElement | null = null;
  let menuData: MenuData | null = null;

  async function loadMenuContent(): Promise<void> {
    containerEl.innerHTML = getSkeletonHTML();

    try {
      const data = await menuApi.getAll<MenuApiData>();
      if (!containerEl.isConnected) {
        return;
      }

      menuData = normalizeCategoriesList(data.categories);

      const filtersEl = createMenuFilters(menuData.FOOD_TAGS, 'all');
      const [defaultActiveCategoryName] = Object.keys(menuData.CATEGORY_DISHES_MAP);
      const tabListEl = createTablist(menuData.CATEGORY_DISHES_MAP, defaultActiveCategoryName);
      menuListEl = createMenuListContainer();
      const dishList = createDishList(menuData.CATEGORY_DISHES_MAP, defaultActiveCategoryName);
      menuListEl.replaceChildren(...dishList);

      containerEl.replaceChildren(filtersEl, tabListEl, menuListEl);
      tabListEl.addEventListener('click', handleCategoryClick);
    } catch {
      if (!containerEl.isConnected) {
        return;
      }

      const errorStateEl = createMenuErrorState();
      const retryBtnEl = errorStateEl.querySelector<HTMLButtonElement>('[data-action="retry-menu"]');
      retryBtnEl?.addEventListener('click', () => {
        void loadMenuContent();
      });
      containerEl.replaceChildren(errorStateEl);
    }
  }

  void loadMenuContent();

  function handleCategoryClick(e: MouseEvent): void {
    const tabListEl = e.currentTarget;
    if (!(tabListEl instanceof HTMLElement)) {
      return;
    }

    const target = e.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const tabBtnTarget = target.closest('[role="tab"]');
    if (!(tabBtnTarget instanceof HTMLButtonElement) || !tabListEl.contains(tabBtnTarget)) {
      return;
    }

    if (tabBtnTarget.getAttribute('aria-selected') === 'true') {
      return;
    }

    const tabBtns = tabListEl.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabBtns.forEach((tabBtn) => {
      tabBtn.setAttribute('aria-selected', String(tabBtn === tabBtnTarget));
    });

    tabBtnTarget.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });

    if (!menuListEl || !menuData) {
      return;
    }

    const activeCategoryName = tabBtnTarget.dataset.categoryName ?? tabBtnTarget.textContent;
    const dishList = createDishList(menuData.CATEGORY_DISHES_MAP, activeCategoryName);
    menuListEl.replaceChildren(...dishList);
  }
}
