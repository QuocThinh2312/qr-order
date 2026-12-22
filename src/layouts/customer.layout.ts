import { getHeaderHTML } from '@/components/customer/header';
import { getBottomNavHTML } from '@/components/customer/bottom-nav';
import { createDesktopNotSupported } from '@/components/customer/desktop-not-supported';
import { getRestaurantInfo, getTableInfo } from '@/utils/getRestaurantTableInfo';

export function mountCustomerLayout(root: HTMLElement): HTMLElement {
  let mainEl = root.querySelector<HTMLElement>('#customer-content');

  if (!mainEl) {
    const {
      name: tableName,
      area: { name: areaName },
    } = getTableInfo();
    const { name: restaurantName } = getRestaurantInfo();

    root.innerHTML = `
      <div id="content" class="lg:hidden">
        ${getHeaderHTML(restaurantName, tableName, areaName)}
        <main id="customer-content" class="@container container flex-1 flex flex-col gap-4 sm:gap-6 p-4 pb-14 lg:hidden"></main>
        ${getBottomNavHTML()};
      </div>
    `;
    root.append(createDesktopNotSupported());

    mainEl = root.querySelector<HTMLElement>('#customer-content')!;
  }

  mainEl.classList.replace('pb-30', 'pb-14');
  mainEl.innerHTML = '';

  return mainEl;
}
