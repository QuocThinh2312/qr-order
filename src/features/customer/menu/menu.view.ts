import type { Dish } from '@/types/dish.types';
import { FOOD_TAG_LABELS, isMenuFilterTag, type MenuFilterTag } from '@/utils/menuFilters';
import { createDishCard } from '@/components/customer/menu-item';
import type { MenuFilterState } from './menu.types';

export function createSearchForm(): HTMLElement {
  const searchEl = document.createElement('search');
  searchEl.innerHTML = `
    <form class="bg-menu-surface flex items-center gap-2 rounded-xl p-4" spellcheck="false" autocomplete="off">
      <svg
        class="text-primary"
        width="17"
        height="17"
        viewBox="0 0 17 17"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15.2167 16.5L9.44167 10.725C8.98333 11.0917 8.45625 11.3819 7.86042 11.5958C7.26458 11.8097 6.63056 11.9167 5.95833 11.9167C4.29306 11.9167 2.88368 11.3399 1.73021 10.1865C0.576736 9.03299 0 7.62361 0 5.95833C0 4.29306 0.576736 2.88368 1.73021 1.73021C2.88368 0.576736 4.29306 0 5.95833 0C7.62361 0 9.03299 0.576736 10.1865 1.73021C11.3399 2.88368 11.9167 4.29306 11.9167 5.95833C11.9167 6.63056 11.8097 7.26458 11.5958 7.86042C11.3819 8.45625 11.0917 8.98333 10.725 9.44167L16.5 15.2167L15.2167 16.5V16.5M5.95833 10.0833C7.10417 10.0833 8.07812 9.68229 8.88021 8.88021C9.68229 8.07812 10.0833 7.10417 10.0833 5.95833C10.0833 4.8125 9.68229 3.83854 8.88021 3.03646C8.07812 2.23438 7.10417 1.83333 5.95833 1.83333C4.8125 1.83333 3.83854 2.23438 3.03646 3.03646C2.23438 3.83854 1.83333 4.8125 1.83333 5.95833C1.83333 7.10417 2.23438 8.07812 3.03646 8.88021C3.83854 9.68229 4.8125 10.0833 5.95833 10.0833V10.0833"
          fill="currentColor"
        />
      </svg>

      <input
        type="text"
        inputmode="search"
        enterkeyhint="search"
        data-menu-search
        aria-label="Tìm kiếm món ăn và đồ uống"
        placeholder="Tìm món ngon, đồ uống mát lạnh..."
        class="text-text-primary placeholder:text-text-primary/70 w-full text-base font-medium"
      />
    </form>
  `;
  return searchEl;
}

export function createPromotionBanner(tableNumber: number): HTMLElement {
  const sectionEl = document.createElement('section');
  sectionEl.setAttribute('aria-label', 'Chương trình ưu đãi');
  sectionEl.className =
    '@container from-primary flex items-center justify-between gap-8 rounded-xl bg-linear-to-r to-[#CC4900] p-4 shadow-xs';
  sectionEl.innerHTML = `
    <div class="text-menu-badge flex min-w-0 flex-1 flex-col gap-1">
      <p class="text-2xs font-bold tracking-wider uppercase">Ưu đãi bàn ${tableNumber}</p>
      <h2 class="text-lg leading-snug font-semibold text-white">Thưởng thức bữa ăn trọn vị cùng Soju</h2>
      <p class="text-xs">Giảm ngay 15% cho set bò nướng</p>
    </div>

    <div
      class="hidden @2xs:flex size-20 shrink-0 items-center justify-center rounded-full bg-[#d97128] text-white"
      aria-hidden="true"
    >
      <svg width="27" height="35" viewBox="0 0 27 35" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M5.25 35V18.9875C3.7625 18.5792 2.51562 17.7625 1.50937 16.5375C0.503125 15.3125 0 13.8833 0 12.25V0H3.5V12.25H5.25V0H8.75V12.25H10.5V0H14V12.25C14 13.8833 13.4969 15.3125 12.4906 16.5375C11.4844 17.7625 10.2375 18.5792 8.75 18.9875V35H5.25V35M22.75 35V21H17.5V8.75C17.5 6.32917 18.3531 4.26562 20.0594 2.55938C21.7656 0.853125 23.8292 0 26.25 0V35H22.75V35"
          fill="currentColor"
        />
      </svg>
    </div>
  `;
  return sectionEl;
}

export function createMenuFilters(dishTags: Set<MenuFilterTag>, activeFilterTag: string | undefined): HTMLDivElement {
  const divEl = document.createElement('div');
  divEl.setAttribute('role', 'group');
  divEl.setAttribute('aria-label', 'Lọc nhanh món ăn');
  divEl.setAttribute('data-menu-filters', '');
  divEl.className = 'flex gap-2 @sm:gap-4 overflow-x-auto [scrollbar:none] [&::-webkit-scrollbar]:hidden';

  dishTags.forEach((tag) => {
    const btnEl = document.createElement('button');
    btnEl.setAttribute('data-filter', tag);
    btnEl.setAttribute('aria-pressed', String(tag === activeFilterTag));
    btnEl.className =
      'bg-menu-surface text-text-primary aria-pressed:bg-text-secondary shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition aria-pressed:py-2 aria-pressed:text-white';
    btnEl.textContent = isMenuFilterTag(tag) ? FOOD_TAG_LABELS[tag] : 'Special 💖';
    divEl.append(btnEl);
  });

  return divEl;
}

export function createTablist(
  categoryDishesMap: Record<string, Dish[]>,
  categoryNameById: Record<string, string>,
  activecategoryId: string | undefined,
): HTMLDivElement {
  const divEl = document.createElement('div');
  divEl.setAttribute('role', 'tablist');
  divEl.setAttribute('aria-label', 'Danh mục thực đơn');
  divEl.setAttribute('data-menu-categories', '');
  divEl.className =
    'border-menu-surface flex gap-5 @sm:gap-7 overflow-x-auto border-b [scrollbar:none] [&::-webkit-scrollbar]:hidden';

  Object.keys(categoryDishesMap).forEach((categoryId) => {
    const btnEl = document.createElement('button');
    btnEl.setAttribute('role', 'tab');
    btnEl.setAttribute('aria-selected', String(categoryId === activecategoryId));
    btnEl.setAttribute('data-category-id', categoryId);
    btnEl.className =
      'text-text-primary/70 aria-selected:border-primary aria-selected:text-primary shrink-0 border-b-2 border-transparent pb-1 text-base font-semibold transition aria-selected:font-bold';
    btnEl.textContent = categoryNameById[categoryId] ?? '';
    divEl.append(btnEl);
  });

  return divEl;
}

export function createMenuListContainer(): HTMLElement {
  const sectionEl = document.createElement('section');
  sectionEl.setAttribute('aria-label', 'Danh sách món ăn');
  sectionEl.setAttribute('data-menu-list', '');
  sectionEl.className = 'grid grid-cols-1 @2xl:grid-cols-2 gap-4';
  return sectionEl;
}

export function createDishEleList(
  categoryDishesMap: Record<string, Dish[]>,
  filterState: MenuFilterState,
): HTMLElement[] {
  const dishList: HTMLElement[] = [];
  const { activeTag, activeCategoryId } = filterState;
  const dishes =
    categoryDishesMap[activeCategoryId]?.filter((dish) => dish.tags.includes(activeTag) || activeTag === 'all') ?? [];

  if (!dishes.length) {
    const divEl = document.createElement('div');
    divEl.setAttribute('role', 'status');
    divEl.className =
      'border-menu-surface @2xl:col-span-2 flex flex-col gap-2.5 items-center justify-center rounded-xl border bg-white px-6 py-12 text-center shadow-2xs';

    divEl.innerHTML = `
       <div class="bg-menu-surface text-primary flex size-16 items-center justify-center rounded-full">
          <svg
            class="size-8"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3C5.91 3 3 5.91 3 9.5C3 13.09 5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5C5 7.01 7.01 5 9.5 5C11.99 5 14 7.01 14 9.5C14 11.99 11.99 14 9.5 14Z"
              fill="currentColor"
            />
          </svg>
      </div>

      <h3 class="text-text-secondary text-base font-bold">Không tìm thấy món ăn phù hợp</h3>
      <p class="text-text-primary/80 max-w-md text-xs leading-relaxed">
        Vui lòng đổi từ khóa tìm kiếm hoặc chọn thẻ lọc khác.
      </p>
    `;

    return [divEl];
  }

  dishes.forEach((dish) => {
    const dishCardEl = createDishCard(dish);
    dishList.push(dishCardEl);
  });

  return dishList;
}

export function getSkeletonHTML(): string {
  return `
    <div aria-busy="true" aria-label="Đang tải thực đơn" class="animate-pulse space-y-4">
      <div
        aria-hidden="true"
        class="flex gap-2 @sm:gap-4 overflow-hidden"
      >
        <div class="bg-menu-surface h-9 w-16 shrink-0 rounded-full"></div>
        <div class="bg-menu-surface h-9 w-24 shrink-0 rounded-full"></div>
        <div class="bg-menu-surface h-9 w-28 shrink-0 rounded-full"></div>
        <div class="bg-menu-surface h-9 w-24 shrink-0 rounded-full"></div>
        <div class="bg-menu-surface h-9 w-24 shrink-0 rounded-full"></div>
        <div class="bg-menu-surface h-9 w-24 shrink-0 rounded-full"></div>
      </div>

      <div
        aria-hidden="true"
        class="border-menu-surface flex gap-5 @sm:gap-7 overflow-hidden border-b pb-1.5"
      >
        <div class="bg-menu-surface h-6 w-16 shrink-0 rounded-md"></div>
        <div class="bg-menu-surface h-6 w-28 shrink-0 rounded-md"></div>
        <div class="bg-menu-surface h-6 w-20 shrink-0 rounded-md"></div>
        <div class="bg-menu-surface h-6 w-24 shrink-0 rounded-md"></div>
        <div class="bg-menu-surface h-6 w-20 shrink-0 rounded-md"></div>
      </div>

      <section
        aria-hidden="true"
        class="grid grid-cols-1 @2xl:grid-cols-2 gap-4"
      >
        <article class="border-menu-surface relative flex items-center justify-between gap-4 rounded-xl border bg-white p-4 shadow-2xs">
          <div class="flex min-w-0 flex-1 flex-col gap-1.5">
            <div class="mb-1 flex items-center gap-1.5">
              <div class="bg-menu-surface h-4 w-20 rounded-full"></div>
            </div>
            <div class="bg-menu-surface h-6 w-3/4 rounded-md"></div>
            <div class="space-y-1">
              <div class="bg-menu-surface h-3 w-full rounded"></div>
              <div class="bg-menu-surface h-3 w-4/5 rounded"></div>
            </div>
            <div class="bg-menu-surface mt-1 h-6 w-24 rounded-md"></div>
          </div>

          <div class="relative size-24 shrink-0">
            <div class="bg-menu-surface size-full rounded-2xl"></div>
            <div class="bg-menu-surface absolute -right-3 -bottom-3 size-12 rounded-full border-2 border-white"></div>
          </div>
        </article>

        <article class="border-menu-surface relative flex items-center justify-between gap-4 rounded-xl border bg-white p-4 shadow-2xs">
          <div class="flex min-w-0 flex-1 flex-col gap-1.5">
            <div class="mb-1 flex items-center gap-1.5">
              <div class="bg-menu-surface h-4 w-24 rounded-full"></div>
            </div>
            <div class="bg-menu-surface h-6 w-2/3 rounded-md"></div>
            <div class="space-y-1">
              <div class="bg-menu-surface h-3 w-full rounded"></div>
              <div class="bg-menu-surface h-3 w-3/4 rounded"></div>
            </div>
            <div class="bg-menu-surface mt-1 h-6 w-24 rounded-md"></div>
          </div>

          <div class="relative size-24 shrink-0">
            <div class="bg-menu-surface size-full rounded-2xl"></div>
            <div class="bg-menu-surface absolute -right-3 -bottom-3 size-12 rounded-full border-2 border-white"></div>
          </div>
        </article>

        <article class="border-menu-surface relative flex items-center justify-between gap-4 rounded-xl border bg-white p-4 shadow-2xs">
          <div class="flex min-w-0 flex-1 flex-col gap-1.5">
            <div class="mb-1 flex items-center gap-1.5">
              <div class="bg-menu-surface h-4 w-20 rounded-full"></div>
            </div>
            <div class="bg-menu-surface h-6 w-3/4 rounded-md"></div>
            <div class="space-y-1">
              <div class="bg-menu-surface h-3 w-full rounded"></div>
              <div class="bg-menu-surface h-3 w-5/6 rounded"></div>
            </div>
            <div class="bg-menu-surface mt-1 h-6 w-24 rounded-md"></div>
          </div>

          <div class="relative size-24 shrink-0">
            <div class="bg-menu-surface size-full rounded-2xl"></div>
            <div class="bg-menu-surface absolute -right-3 -bottom-3 size-12 rounded-full border-2 border-white"></div>
          </div>
        </article>

        <article class="border-menu-surface relative flex items-center justify-between gap-4 rounded-xl border bg-white p-4 shadow-2xs">
          <div class="flex min-w-0 flex-1 flex-col gap-1.5">
            <div class="mb-1 flex items-center gap-1.5">
              <div class="bg-menu-surface h-4 w-24 rounded-full"></div>
            </div>
            <div class="bg-menu-surface h-6 w-3/5 rounded-md"></div>
            <div class="space-y-1">
              <div class="bg-menu-surface h-3 w-full rounded"></div>
              <div class="bg-menu-surface h-3 w-2/3 rounded"></div>
            </div>
            <div class="bg-menu-surface mt-1 h-6 w-24 rounded-md"></div>
          </div>

          <div class="relative size-24 shrink-0">
            <div class="bg-menu-surface size-full rounded-2xl"></div>
            <div class="bg-menu-surface absolute -right-3 -bottom-3 size-12 rounded-full border-2 border-white"></div>
          </div>
        </article>

        <article class="border-menu-surface relative flex items-center justify-between gap-4 rounded-xl border bg-white p-4 shadow-2xs">
          <div class="flex min-w-0 flex-1 flex-col gap-1.5">
            <div class="mb-1 flex items-center gap-1.5">
              <div class="bg-menu-surface h-4 w-20 rounded-full"></div>
            </div>
            <div class="bg-menu-surface h-6 w-3/4 rounded-md"></div>
            <div class="space-y-1">
              <div class="bg-menu-surface h-3 w-full rounded"></div>
              <div class="bg-menu-surface h-3 w-4/5 rounded"></div>
            </div>
            <div class="bg-menu-surface mt-1 h-6 w-24 rounded-md"></div>
          </div>

          <div class="relative size-24 shrink-0">
            <div class="bg-menu-surface size-full rounded-2xl"></div>
            <div class="bg-menu-surface absolute -right-3 -bottom-3 size-12 rounded-full border-2 border-white"></div>
          </div>
        </article>

        <article class="border-menu-surface relative flex items-center justify-between gap-4 rounded-xl border bg-white p-4 shadow-2xs">
          <div class="flex min-w-0 flex-1 flex-col gap-1.5">
            <div class="mb-1 flex items-center gap-1.5">
              <div class="bg-menu-surface h-4 w-24 rounded-full"></div>
            </div>
            <div class="bg-menu-surface h-6 w-2/3 rounded-md"></div>
            <div class="space-y-1">
              <div class="bg-menu-surface h-3 w-full rounded"></div>
              <div class="bg-menu-surface h-3 w-3/4 rounded"></div>
            </div>
            <div class="bg-menu-surface mt-1 h-6 w-24 rounded-md"></div>
          </div>

          <div class="relative size-24 shrink-0">
            <div class="bg-menu-surface size-full rounded-2xl"></div>
            <div class="bg-menu-surface absolute -right-3 -bottom-3 size-12 rounded-full border-2 border-white"></div>
          </div>
        </article>
      </section>
    </div>
  `;
}

export function createMenuErrorState(
  message = 'Kết nối mạng tại bàn đang chập chờn hoặc hệ thống tạm gián đoạn. Vui lòng thử lại sau.',
): HTMLDivElement {
  const divEl = document.createElement('div');
  divEl.setAttribute('role', 'alert');
  divEl.className =
    'border-menu-surface flex flex-col items-center justify-center rounded-xl border bg-white px-6 py-12 text-center shadow-2xs';

  divEl.innerHTML = `
    <div class="text-primary mb-4 flex size-16 items-center justify-center rounded-full bg-menu-badge-spicy">
      <svg
        class="size-7"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 17H11V15H13V17ZM13 13H11V7H13V13Z"
          fill="currentColor"
        />
      </svg>
    </div>

    <h3 class="text-text-secondary text-base font-bold">Không thể tải thực đơn lúc này</h3>
    <p data-error-message class="text-text-primary/80 mt-1.5 max-w-xs text-xs leading-relaxed"></p>

    <button
      data-action="retry-menu"
      class="bg-primary mt-5 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition active:scale-95"
    >
      Thử lại
    </button>
  `;

  const messageEl = divEl.querySelector<HTMLParagraphElement>('p[data-error-message]');
  if (messageEl) {
    messageEl.textContent = message;
  }

  return divEl;
}
