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
import type { MenuApiData } from '@/types/dish.types';
import type { MenuData, MenuFilterState } from './menu.types';
import { normalizeCategoriesList } from '@/utils/normalizeDishData';
import { isMenuFilterTag } from '@/utils/menu-filters';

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

      tabListEl.addEventListener('click', handleTabClick);
      filtersEl.addEventListener('click', handleFilterClick);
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
    if (!(target instanceof HTMLElement)) {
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
    const { categoryDishesMap } = menuData;
    const dishList = createDishList(categoryDishesMap, filterState);
    menuListEl.replaceChildren(...dishList);
  }
}
