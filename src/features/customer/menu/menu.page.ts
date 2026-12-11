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
import { createFloatingCart, updateFloatingCart, animateFloatingCart } from '@/components/customer/floating-cart';
import type { MenuApiData } from '@/types/dish.types';
import type { MenuData, MenuFilterState } from './menu.types';
import { normalizeCategoriesList } from '@/utils/normalizeDishData';
import { isMenuFilterTag } from '@/utils/menuFilters';
import { isDishAvailable } from '@/utils/checkDishState';
import { cartStore } from '@/store/cart.store';
import { showCartToast, triggerAddToCartBtnFeedback } from '@/utils/cartAnimation';

export function mountMenuPage(root: HTMLElement): void {
  const mainEl = mountCustomerLayout(root);
  updateActiveBottomNav(root, '/menu');

  const containerEl = document.createElement('div');
  containerEl.className = 'flex flex-col gap-4 sm:gap-6';

  const searchForm = createSearchForm();
  const promotionBanner = createPromotionBanner(20);
  mainEl.append(searchForm, promotionBanner, containerEl);

  let menuListEl: HTMLElement | null = null;
  let menuData: MenuData | null = null;
  const filterState: MenuFilterState = {
    activeTag: 'all',
    keyword: '',
    activeCategoryId: '',
  };

  async function loadMenuContent(): Promise<void> {
    containerEl.innerHTML = getSkeletonHTML();

    try {
      const data = await menuApi.getAll<MenuApiData>();
      if (!containerEl.isConnected) {
        return;
      }

      menuData = normalizeCategoriesList(data.categories);
      const { dishTags, categoryDishesMap, categoryNameById } = menuData;

      filterState.activeTag = dishTags.values().next().value ?? 'all';
      const filtersEl = createMenuFilters(dishTags, filterState.activeTag);

      filterState.activeCategoryId = Object.keys(categoryDishesMap)[0] ?? '';
      const tabListEl = createTablist(categoryDishesMap, categoryNameById, filterState.activeCategoryId);

      menuListEl = createMenuListContainer();
      const dishList = createDishList(categoryDishesMap, filterState);

      menuListEl.replaceChildren(...dishList);
      containerEl.replaceChildren(filtersEl, tabListEl, menuListEl);

      const totalItems = cartStore.getTotalItems();
      const totalPrice = cartStore.getTotalPrice(categoryDishesMap);
      const existingFloatingCart = mainEl.querySelector<HTMLElement>('aside[data-floating-cart]');

      if (totalItems > 0) {
        if (existingFloatingCart) {
          updateFloatingCart(existingFloatingCart, totalItems, totalPrice);
        } else {
          const floatingCart = createFloatingCart(totalItems, 20, totalPrice);
          mainEl.append(floatingCart);
          mainEl.classList.replace('pb-14', 'pb-30');
        }
      }

      tabListEl.addEventListener('click', handleTabClick);
      filtersEl.addEventListener('click', handleFilterClick);
      menuListEl.addEventListener('click', handleAddToCartClick);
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
    const dishList = createDishList(menuData.categoryDishesMap, filterState);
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

    const dishId = dishItem.dataset.dishId;
    const categoryId = dishItem.dataset.categoryId;
    if (!dishId || !categoryId || !menuData) {
      return;
    }

    const dish = menuData.categoryDishesMap[categoryId]?.find((item) => item.id === dishId);
    if (!dish || !isDishAvailable(dishId, categoryId, menuData)) {
      return;
    }

    cartStore.addItem(dishId);
    triggerAddToCartBtnFeedback(addToCartBtn);
    showCartToast(dish.name);

    const currFloatingCart = mainEl.querySelector<HTMLElement>('aside[data-floating-cart]');
    const totalItems = cartStore.getTotalItems();
    const totalPrice = cartStore.getTotalPrice(menuData.categoryDishesMap);

    if (currFloatingCart instanceof HTMLElement) {
      updateFloatingCart(currFloatingCart, totalItems, totalPrice);
    } else {
      const floatingCart = createFloatingCart(totalItems, 20, totalPrice);
      mainEl.append(floatingCart);
      mainEl.classList.replace('pb-14', 'pb-30');
      animateFloatingCart(floatingCart);
    }
  }
}
