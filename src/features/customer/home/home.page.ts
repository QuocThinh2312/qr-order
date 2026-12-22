import publicTables from '@/api/public-tables.api';
import {
  createPageContainer,
  createPreServiceRequestsSection,
  createRestaurantCoverImage,
  createRestaurantHeader,
  createTableActionsSection,
  createTableInfoSection,
  getInvalidQrUI,
  getSkeletonHTML,
} from './home.view';
import { getImageSizeFromUrl } from '@/utils/getImageSize';
import { getQrTokenFromUrl } from '@/utils/getQrToken';
import { setLocalStorage } from '@/utils/storage';
import { STORAGE_KEYS } from '@/constants/storage.constants';
import { createDesktopNotSupported } from '@/components/customer/desktop-not-supported';
import { router } from '@/router/index';
import guestSessionApi from '@/api/guest-session.api';
import { showToast } from '@/components/customer/toast';
import { ApiClientError } from '@/api/client';
import type { RestaurantTable } from '@/types/restaurant.types';
import type { GuestSession } from '@/types/session.types';

export function mountHomePage(root: HTMLElement): void {
  const qrToken = getQrTokenFromUrl();

  async function loadHomeContent(): Promise<void> {
    root.innerHTML = getSkeletonHTML();

    try {
      const { restaurant, table } = await publicTables.get<RestaurantTable>(qrToken);
      setLocalStorage(STORAGE_KEYS.QR_TOKEN, qrToken);
      setLocalStorage(STORAGE_KEYS.TABLE_INFO, table);
      setLocalStorage(STORAGE_KEYS.RESTAURANT_INFO, restaurant);

      const {
        name: restaurantName,
        slogan: restaurantSlogan,
        coverImage: { url: imageUrl },
      } = restaurant;
      const {
        name: tableName,
        area: { name: areaName },
      } = table;
      const { width, height } = getImageSizeFromUrl(imageUrl);

      const pageContainer = createPageContainer();
      const mainEl = pageContainer.firstElementChild;
      root.replaceChildren(pageContainer, createDesktopNotSupported());

      const restaurantHeaderEl = createRestaurantHeader(restaurantName, restaurantSlogan);
      const restaurantCoverImageEl = createRestaurantCoverImage(imageUrl, width, height, restaurantName);
      const tableInfoSectionEl = createTableInfoSection(tableName, areaName);
      const preServiceRequestsSectionEl = createPreServiceRequestsSection();
      const tableActionsSectionEl = createTableActionsSection(tableName);
      mainEl?.append(
        restaurantHeaderEl,
        restaurantCoverImageEl,
        tableInfoSectionEl,
        preServiceRequestsSectionEl,
        tableActionsSectionEl,
      );
      router.updatePageLinks();

      tableInfoSectionEl.addEventListener('click', handleGuestCountChange);
      tableActionsSectionEl.addEventListener(
        'click',
        (e) => {
          void handleStartOrdering(e);
        },
        { capture: true },
      );
    } catch (error) {
      if (error instanceof ApiClientError) {
        root.innerHTML = getInvalidQrUI(error.message);
      }
    }
  }

  void loadHomeContent();

  async function handleStartOrdering(e: MouseEvent): Promise<void> {
    const target = e.target;
    if (!(target instanceof Element)) {
      return;
    }

    const startOrderingBtn = target.closest('[data-action="start-ordering"]');
    if (!startOrderingBtn) {
      return;
    }

    const guestCountEl = root.querySelector<HTMLElement>('[data-guest-count]');
    if (!guestCountEl) {
      return;
    }

    const guestCount = Number(guestCountEl.textContent);

    try {
      const res = await guestSessionApi.createSession<GuestSession>(qrToken, guestCount);
      setLocalStorage(STORAGE_KEYS.SESSION_TOKEN, res.sessionToken);
    } catch (error) {
      console.error(error);
      if (error instanceof ApiClientError) {
        showToast('error', error.message, 'Không thể mở phiên gọi món');
      }
    }
  }

  function handleGuestCountChange(e: MouseEvent): void {
    const currentTarget = e.currentTarget;
    if (!(currentTarget instanceof HTMLElement)) {
      return;
    }

    const target = e.target;
    if (!(target instanceof Element)) {
      return;
    }

    const outputEl = currentTarget.querySelector<HTMLOutputElement>('[data-guest-count]');
    if (!outputEl) {
      return;
    }

    if (target.closest('[data-action="decrease-guest"]')) {
      outputEl.value = String(Math.max(+outputEl.value - 1, 1));
      return;
    }

    if (target.closest('[data-action="increase-guest"]')) {
      outputEl.value = String(+outputEl.value + 1);
      return;
    }
  }
}
