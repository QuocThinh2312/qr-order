import { getHeaderHTML } from '../components/customer/header';
import { getBottomNavHTML } from '../components/customer/bottom-nav';

export function mountCustomerLayout(root: HTMLElement): HTMLElement {
  let mainEl = root.querySelector<HTMLElement>('#customer-content');

  if (!mainEl) {
    root.innerHTML = `
      ${getHeaderHTML(20, 1)}
      <main id="customer-content" class="mx-auto w-full max-w-md flex-1 flex flex-col gap-4 p-4 pb-30"></main>
      ${getBottomNavHTML()};
    `;

    mainEl = root.querySelector<HTMLElement>('#customer-content')!;
  }

  return mainEl;
}
