import { getHeaderHTML } from '@/components/customer/header';
import { getBottomNavHTML } from '@/components/customer/bottom-nav';

export function mountCustomerLayout(root: HTMLElement): HTMLElement {
  let mainEl = root.querySelector<HTMLElement>('#customer-content');

  if (!mainEl) {
    root.innerHTML = `
      ${getHeaderHTML(20, 1)}
      <main id="customer-content" class="@container container flex-1 flex flex-col gap-4 sm:gap-6 p-4 pb-14">
      </main>
      ${getBottomNavHTML()};
    `;

    mainEl = root.querySelector<HTMLElement>('#customer-content')!;
  }

  mainEl.classList.replace('pb-30', 'pb-14');
  mainEl.innerHTML = '';

  return mainEl;
}
