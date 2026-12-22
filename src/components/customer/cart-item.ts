import { formatCurrency } from '@/utils/formatCurrency';
import { BILLING_CONFIG } from '@/constants/billing.constants';
import type { CartItem } from '@/types/cart.types';

export function updateCartItem(cartItemEl: HTMLElement, itemCount: number, itemSubtotal: number): void {
  if (itemCount <= 0) {
    const cartItemContainerEl = cartItemEl.closest('li');
    cartItemContainerEl?.remove();
    return;
  }

  const countEl = cartItemEl.querySelector<HTMLElement>('[data-item-qty]');
  const subtotalEl = cartItemEl.querySelector<HTMLParagraphElement>('[data-item-subtotal]');
  if (!countEl || !subtotalEl) {
    return;
  }

  countEl.textContent = String(itemCount);

  if (subtotalEl.firstChild) {
    subtotalEl.firstChild.textContent = String(formatCurrency(itemSubtotal));
  }
}

export function createCartItem(dish: CartItem): HTMLElement {
  const liEl = document.createElement('li');
  const articleEl = document.createElement('article');
  articleEl.setAttribute('data-cart-item-id', dish.menuItemId);
  articleEl.className = 'border-menu-surface flex flex-col gap-3.5 rounded-2xl border bg-white p-3.5 shadow-2xs sm:p-4';

  articleEl.innerHTML = `
    <div class="flex items-start gap-3.5">
      ${getDishImgHTML(String(dish.imageUrl), String(dish.name))}

      <div class="flex min-w-0 flex-1 flex-col gap-1.5">
        ${getDishDetailsHTML(String(dish.name), Number(dish.unitPrice) * dish.quantity, dish.note)}
      </div>
    </div>

    <div class="flex items-center justify-between gap-3">
      ${getDishActionsHTML(String(dish.name), dish.quantity)}
    </div>
  `;

  liEl.append(articleEl);

  return liEl;
}

function getDishActionsHTML(dishName: string, dishQuantity: number): string {
  return `
    <span class="text-text-primary text-xs font-bold tracking-wider uppercase"> Số lượng phần </span>

    <div class="bg-menu-surface flex items-center gap-2.5 rounded-full p-1">
      <button
        data-action="decrease-qty"
        aria-label="Giảm số lượng ${dishName}"
        class="border-menu-surface text-text-secondary flex size-8 touch-manipulation items-center justify-center rounded-full border bg-white shadow-2xs transition active:scale-90 sm:size-9"
      >
        <svg
          aria-hidden="true"
          class="pointer-events-none size-3.5"
          viewBox="0 0 11 2"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 1.5V0H10.5V1.5H0V1.5" fill="currentColor" />
        </svg>
      </button>

      <output
        data-item-qty
        aria-live="polite"
        class="text-text-secondary min-w-5 text-center text-lg font-bold tabular-nums select-none"
      >
        ${dishQuantity}
      </output>

      <button
        data-action="increase-qty"
        aria-label="Tăng số lượng ${dishName}"
        class="bg-primary flex size-8 touch-manipulation items-center justify-center rounded-full text-white shadow-2xs transition active:scale-90 sm:size-9"
      >
        <svg
          class="pointer-events-none size-3"
          viewBox="0 0 11 11"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M4.5 6H0V4.5H4.5V0H6V4.5H10.5V6H6V10.5H4.5V6V6" fill="currentColor" />
        </svg>
      </button>
    </div>
  `;
}

function getDishImgHTML(imageUrl: string, dishName: string): string {
  return `
    <img
      src="${imageUrl}"
      alt="${dishName}"
      width="80"
      height="80"
      loading="lazy"
      class="size-20 shrink-0 rounded-2xl object-cover sm:size-24"
    />
  `;
}

function getDishDetailsHTML(dishName: string, dishSubtotal: number, note: string): string {
  return `
    <div class="flex items-start justify-between gap-2">
      <h3 class="text-text-secondary text-lg leading-snug font-bold">${dishName}</h3>

      <button
        data-action="remove-item"
        aria-label="Xóa ${dishName} khỏi giỏ"
        class="text-text-primary -mt-0.5 -mr-1 shrink-0 touch-manipulation rounded-lg p-1.5 transition active:scale-90"
      >
        <svg class="size-5 pointer-events-none" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M2.5 15C2.04167 15 1.64931 14.8368 1.32292 14.5104C0.996528 14.184 0.833333 13.7917 0.833333 13.3333V2.5H0V0.833333H4.16667V0H9.16667V0.833333H13.3333V2.5H12.5V13.3333C12.5 13.7917 12.3368 14.184 12.0104 14.5104C11.684 14.8368 11.2917 15 10.8333 15H2.5V15M10.8333 2.5H2.5V13.3333V13.3333V13.3333H10.8333V13.3333V13.3333V2.5V2.5M4.16667 11.6667H5.83333V4.16667H4.16667V11.6667V11.6667M7.5 11.6667H9.16667V4.16667H7.5V11.6667V11.6667M2.5 2.5V2.5V13.3333V13.3333V13.3333V13.3333V13.3333V13.3333V2.5V2.5"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>

    <p data-item-subtotal class="text-primary text-base font-bold tabular-nums">
      ${formatCurrency(dishSubtotal)}<span class="text-xs font-bold">đ</span>
    </p>

    <label
      class="bg-menu-surface/70 focus-within:border-primary focus-within:ring-primary/20 flex w-full items-center gap-1.5 rounded-lg border border-transparent px-2.5 py-1.5 transition focus-within:bg-white focus-within:ring-2"
    >
      <svg
        aria-hidden="true"
        class="text-primary size-3.5"
        viewBox="0 0 11 10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 5.83333V4.66667H4.08333V5.83333H0V5.83333M0 3.5V2.33333H6.41667V3.5H0V3.5M0 1.16667V0H6.41667V1.16667H0V1.16667M5.25 9.33333V7.53958L8.47292 4.33125C8.56042 4.24375 8.65764 4.18056 8.76458 4.14167C8.87153 4.10278 8.97847 4.08333 9.08542 4.08333C9.20208 4.08333 9.31389 4.10521 9.42083 4.14896C9.52778 4.19271 9.625 4.25833 9.7125 4.34583L10.2521 4.88542C10.3299 4.97292 10.3906 5.07014 10.4344 5.17708C10.4781 5.28403 10.5 5.39097 10.5 5.49792C10.5 5.60486 10.4806 5.71424 10.4417 5.82604C10.4028 5.93785 10.3396 6.0375 10.2521 6.125L7.04375 9.33333H5.25V9.33333M9.625 5.49792V5.49792L9.08542 4.95833V4.95833L9.625 5.49792V5.49792M6.125 8.45833H6.67917L8.44375 6.67917L8.18125 6.40208L7.90417 6.13958L6.125 7.90417V8.45833V8.45833M8.18125 6.40208L7.90417 6.13958V6.13958L8.44375 6.67917V6.67917L8.18125 6.40208V6.40208"
          fill="currentColor"
        />
      </svg>

      <input
        type="text"
        data-item-note
        maxlength="${BILLING_CONFIG.MAX_KITCHEN_NOTE_LENGTH}"
        placeholder="Thêm ghi chú cho món này..."
        value="${note}"
        aria-label="Ghi chú cho ${dishName}"
        class="text-text-secondary placeholder:text-text-primary/60 min-w-0 flex-1 bg-transparent text-xs outline-none"
      />
    </label>
  `;
}
