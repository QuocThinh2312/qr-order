import menuApi from '@/api/menu.api';
import {
  createSearchForm,
  createPromotionBanner,
  createMenuFilters,
  createDishEleList,
  createMenuListContainer,
  createTablist,
  getSkeletonHTML,
  createMenuErrorState,
} from './menu.view';
import { mountCustomerLayout } from '@/layouts/customer.layout';
import { updateActiveBottomNav } from '@/components/customer/bottom-nav';
import { createFloatingCart, updateFloatingCart, animateFloatingCart } from '@/components/customer/floating-cart';
import { normalizeDishes } from '@/utils/normalizeDishes';
import { isMenuFilterTag } from '@/utils/menuFilters';
import { isDishAvailable } from '@/utils/checkDishState';
import { cartStore } from '@/store/cart.store';
import { showCartToast, triggerAddToCartBtnFeedback } from '@/utils/cartAnimation';
import { router } from '@/router/index';
import { ROUTES } from '@/constants/routes.constants';
import { getTableInfo } from '@/utils/getRestaurantTableInfo';
import type { CartSummary } from '@/types/cart.types';
import type { MenuApiData } from '@/types/dish.types';
import type { MenuData, MenuFilterState } from './menu.types';

export function mountMenuPage(root: HTMLElement): () => void {
  const mainEl = mountCustomerLayout(root);
  updateActiveBottomNav(root, ROUTES.MENU);

  const { name: tableName } = getTableInfo();

  const containerEl = document.createElement('div');
  containerEl.className = 'flex flex-col gap-4 sm:gap-6';

  const searchForm = createSearchForm();
  const promotionBanner = createPromotionBanner(tableName);
  mainEl.append(searchForm, promotionBanner, containerEl);

  let menuListEl: HTMLElement | null = null;
  let menuData: MenuData | null = null;
  const filterState: MenuFilterState = {
    activeTag: 'all',
    keyword: '',
    activeCategoryId: '',
  };

  const unsubscribe = cartStore.subscribe(syncFloatingCartUI);
  syncFloatingCartUI(cartStore.getSummary());

  function syncFloatingCartUI(cartSummary: CartSummary): void {
    const { cartTotalItems, subtotal } = cartSummary;
    let floatingCartEl = mainEl.querySelector<HTMLElement>('aside[data-floating-cart]');

    if (!floatingCartEl && cartTotalItems > 0) {
      floatingCartEl = createFloatingCart(cartTotalItems, tableName, subtotal);
      mainEl.append(floatingCartEl);
      mainEl.classList.replace('pb-14', 'pb-30');
      animateFloatingCart(floatingCartEl);
    }

    if (!floatingCartEl) {
      return;
    }

    updateFloatingCart(floatingCartEl, cartTotalItems, subtotal);
  }

  async function loadMenuContent(): Promise<void> {
    containerEl.innerHTML = getSkeletonHTML();

    try {
      const menuInfo = await menuApi.getAll<MenuApiData>();
      if (!containerEl.isConnected) {
        return;
      }

      menuData = normalizeDishes(menuInfo.items);
      const { dishTags, categoryDishesMap, categoryNameById } = menuData;

      filterState.activeTag = dishTags.values().next().value ?? 'all';
      const filtersEl = createMenuFilters(dishTags, filterState.activeTag);

      filterState.activeCategoryId = Object.keys(categoryDishesMap)[0] ?? '';
      const tabListEl = createTablist(categoryDishesMap, categoryNameById, filterState.activeCategoryId);

      menuListEl = createMenuListContainer();
      const dishList = createDishEleList(categoryDishesMap, filterState);
      menuListEl.replaceChildren(...dishList);

      containerEl.replaceChildren(filtersEl, tabListEl, menuListEl);

      tabListEl.addEventListener('click', handleTabClick);
      filtersEl.addEventListener('click', handleFilterClick);
      menuListEl.addEventListener('click', handleAddToCartClick);

      router.updatePageLinks();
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

  function handleTabClick(e: MouseEvent): void {
    const tabListEl = e.currentTarget;
    if (!(tabListEl instanceof HTMLElement)) {
      return;
    }

    const target = e.target;
    if (!(target instanceof Element)) {
      return;
    }

    const tabBtnTarget = target.closest('[role="tab"]');
    if (!(tabBtnTarget instanceof HTMLButtonElement) || !tabListEl.contains(tabBtnTarget)) {
      return;
    }

    if (tabBtnTarget.getAttribute('aria-selected') === 'true') {
      return;
    }

    filterState.activeCategoryId = tabBtnTarget.dataset.categoryId ?? '';

    const tabBtns = tabListEl.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabBtns.forEach((tabBtn) => {
      tabBtn.setAttribute('aria-selected', String(tabBtn === tabBtnTarget));
    });

    tabBtnTarget.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });

    renderMenuList();
  }

  function handleFilterClick(e: MouseEvent): void {
    const filterContainer = e.currentTarget;
    if (!(filterContainer instanceof HTMLElement)) {
      return;
    }

    const target = e.target;
    if (!(target instanceof Element)) {
      return;
    }

    const filterBtnTarget = target.closest('[data-filter]');
    if (!(filterBtnTarget instanceof HTMLButtonElement) || !filterContainer.contains(filterBtnTarget)) {
      return;
    }

    if (filterBtnTarget.getAttribute('aria-pressed') === 'true') {
      return;
    }

    const tag = filterBtnTarget.dataset.filter ?? '';
    filterState.activeTag = isMenuFilterTag(tag) ? tag : 'all';

    const filterBtns = filterContainer.querySelectorAll<HTMLButtonElement>('[data-filter]');
    filterBtns.forEach((filterBtn) => {
      filterBtn.setAttribute('aria-pressed', String(filterBtn === filterBtnTarget));
    });

    filterBtnTarget.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });

    renderMenuList();
  }

  function renderMenuList(): void {
    if (!menuListEl || !menuData) {
      return;
    }
    const dishList = createDishEleList(menuData.categoryDishesMap, filterState);
    menuListEl.replaceChildren(...dishList);
  }

  function handleAddToCartClick(e: MouseEvent): void {
    const target = e.target;
    if (!(target instanceof Element)) {
      return;
    }

    const addToCartBtn = target.closest('button[data-action="add-to-cart"]');
    if (!(addToCartBtn instanceof HTMLButtonElement)) {
      return;
    }

    const dishItem = target.closest('article[data-dish-id][data-category-id]');
    if (!(dishItem instanceof HTMLElement)) {
      return;
    }

    const { dishId, categoryId } = dishItem.dataset;
    if (!dishId || !categoryId || !menuData) {
      return;
    }

    const dish = menuData.categoryDishesMap[categoryId]?.find((item) => item.id === dishId);
    if (!dish || !isDishAvailable(dishId, categoryId, menuData)) {
      return;
    }

    cartStore.addItem(dish);
    triggerAddToCartBtnFeedback(addToCartBtn);
    showCartToast(dish.name);

    router.updatePageLinks();
  }

  return unsubscribe;
}
