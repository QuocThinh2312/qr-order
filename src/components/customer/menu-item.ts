import type { Dish } from '@/types/dish.types';
import { formatCurrency } from '@/utils/formatCurrency';
import { FOOD_TAG_LABELS, FOOD_TAG_BG_COLORS, isDishTag } from '@/utils/menuFilters';

export function createDishCard(dish: Dish): HTMLElement {
  const articleEl = document.createElement('article');
  articleEl.setAttribute('data-dish-id', dish.id);
  articleEl.setAttribute('data-category-id', dish.categoryId);
  articleEl.className =
    'border-menu-surface relative flex items-center justify-between gap-4 rounded-xl border bg-white p-4 shadow-2xs';
  articleEl.innerHTML = `${getDishDetailsHTML(dish)}${getDishImageHTML(dish)}`;
  return articleEl;
}

function getDishDetailsHTML(dish: Dish): string {
  return `
    <div class="flex min-w-0 flex-1 flex-col gap-0.5">
      ${getFoodBadgesHTML(dish.tags, dish.isAvailable)}
      <h3 class="text-text-secondary truncate text-lg font-bold">${dish.name}</h3>
      <p class="text-text-primary line-clamp-2 text-xs leading-relaxed">${dish.desc}</p>
      <p class="text-primary text-xl font-bold tabular-nums">
      ${formatCurrency(dish.price)}<span class="ml-0.5 text-xs font-bold">đ</span>
      </p>
    </div>
  `;
}

function getFoodBadgesHTML(dishTags: string[], isAvailable: boolean): string {
  const divEl = document.createElement('div');
  divEl.className = 'mb-1.5 flex flex-wrap items-center gap-1.5';

  if (!isAvailable) {
    const spanEl = document.createElement('span');
    spanEl.className =
      'bg-menu-badge text-text-primary inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-2xs text-center font-bold';
    spanEl.textContent = 'Hết hàng hôm nay 🚫';
    divEl.append(spanEl);
    return divEl.outerHTML;
  }

  dishTags.forEach((tag) => {
    const spanEl = document.createElement('span');
    const bgBadge = isDishTag(tag) ? FOOD_TAG_BG_COLORS[tag] : 'bg-[#E8EDFA]';
    const label = isDishTag(tag) ? FOOD_TAG_LABELS[tag] : 'Suggest ✅';

    spanEl.className = `${bgBadge} text-text-primary inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-2xs text-center font-bold`;
    spanEl.textContent = label;
    divEl.append(spanEl);
  });

  return divEl.outerHTML;
}

function getDishImageHTML(dish: Dish): string {
  return `
    <div class="relative size-24 shrink-0">
      <img
        src="${dish.imageUrl}"
        alt="${dish.name}"
        loading="lazy"
        class="size-full rounded-2xl object-cover"
        width="96"
        height="96"
      />

      <button
        data-action="add-to-cart"
        aria-label="Thêm ${dish.name} vào giỏ"
        class="bg-primary absolute -right-3 -bottom-3 flex size-12 items-center justify-center rounded-full text-white shadow-md transition active:scale-90"
      >
        <svg class="pointer-events-none" width="15" height="15" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M5.5 7.33333H0V5.5H5.5V0H7.33333V5.5H12.8333V7.33333H7.33333V12.8333H5.5V7.33333V7.33333"
            fill="currentColor"
          />
        </svg>
      </button>

      <div class="${dish.isAvailable ? 'hidden' : 'flex'} absolute inset-0 items-center justify-center rounded-xl bg-black/50 px-1 text-center">
        <span class="text-3xs leading-tight font-bold tracking-wider text-white uppercase">
          Tạm hết món
        </span>
      </div>
    </div>

    <div
      aria-hidden="true"
      class="${dish.isAvailable ? 'hidden' : 'block'} bg-menu-item-unavailable absolute inset-0 z-10 cursor-not-allowed backdrop-grayscale-[0.65]"
    ></div>
  `;
}
