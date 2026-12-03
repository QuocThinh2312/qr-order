import type { Dish } from '@/types/dish.types';
import { mapFoodTag } from '@/utils/menu-filters';
import { createDishCard } from '@/components/customer/dish-card';

export function getSearchFormHTML(): string {
  return `
    <search>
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
          class="text-text-primary placeholder:text-text-primary/70 w-full text-sm"
        />
      </form>
    </search>
  `;
}

export function getPromotionBannerHTML(tableId: number): string {
  return `
    <section
      aria-label="Chương trình ưu đãi"
      class="@container from-primary flex items-center justify-between gap-8 rounded-xl bg-linear-to-r to-[#CC4900] p-4 shadow-xs"
    >
      <div class="text-menu-badge flex min-w-0 flex-1 flex-col gap-1">
        <p class="text-2xs font-bold tracking-wider uppercase">Ưu đãi bàn ${tableId}</p>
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
    </section>
  `;
}

export function createMenuFilters(foodTags: string[]): HTMLDivElement {
  const divEl = document.createElement('div');
  divEl.setAttribute('role', 'group');
  divEl.setAttribute('aria-label', 'Lọc nhanh món ăn');
  divEl.setAttribute('data-menu-filters', '');
  divEl.className = 'flex gap-2 @sm:gap-4 overflow-x-auto [scrollbar:none] [&::-webkit-scrollbar]:hidden';

  foodTags.forEach((tag) => {
    const btnEl = document.createElement('button');
    btnEl.setAttribute('data-filter', tag);
    btnEl.setAttribute('aria-pressed', String(tag === 'all'));
    btnEl.className =
      'bg-menu-surface text-text-primary aria-pressed:bg-text-secondary shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold transition aria-pressed:py-2 aria-pressed:text-white';

    const defaultTag = 'Recommend ✅';
    btnEl.textContent = mapFoodTag[tag] ?? defaultTag;
    divEl.append(btnEl);
  });

  return divEl;
}

export function createTablist(categories: string[]): HTMLDivElement {
  const divEl = document.createElement('div');
  divEl.setAttribute('role', 'tablist');
  divEl.setAttribute('aria-label', 'Danh mục thực đơn');
  divEl.setAttribute('data-menu-categories', '');
  divEl.className =
    'border-menu-surface flex gap-5 @sm:gap-7 overflow-x-auto border-b [scrollbar:none] [&::-webkit-scrollbar]:hidden';

  categories.forEach((category) => {
    const btnEl = document.createElement('button');
    btnEl.setAttribute('role', 'tab');
    btnEl.setAttribute('aria-selected', String(!divEl.innerHTML));
    btnEl.className =
      'text-text-primary/70 aria-selected:border-primary aria-selected:text-primary shrink-0 border-b-2 border-transparent pb-1 text-base font-semibold transition aria-selected:font-bold';
    btnEl.textContent = category;
    divEl.append(btnEl);
  });

  return divEl;
}

export function createMenuList(dishes: Dish[]): HTMLElement {
  const sectionEl = document.createElement('section');
  sectionEl.setAttribute('aria-label', 'Danh sách món ăn');
  sectionEl.setAttribute('data-menu-list', '');
  sectionEl.className = 'grid grid-cols-1 @2xl:grid-cols-2 gap-4';

  dishes.forEach((dish) => {
    const dishCardEl = createDishCard(dish);
    sectionEl.append(dishCardEl);
  });

  return sectionEl;
}
