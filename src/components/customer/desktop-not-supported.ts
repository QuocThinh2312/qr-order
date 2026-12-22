import { getRestaurantInfo } from '@/utils/getRestaurantTableInfo';

const { name: RESTAURANT_NAME } = getRestaurantInfo();
const DEFAULT_COPY_LABEL = 'Sao chép đường dẫn';
const COPY_FEEDBACK_MS = 2000;

export function createDesktopNotSupported(): HTMLElement {
  const section = document.createElement('section');
  section.setAttribute('aria-labelledby', 'desktop-unsupported-title');
  section.className =
    'bg-menu-surface/50 text-text-primary hidden min-h-dvh w-full flex-col items-center justify-center px-6 py-8 lg:flex';

  section.innerHTML = `
    <div class="flex w-full max-w-lg flex-col gap-6">
      <header class="flex flex-col gap-3 items-center text-center">
        <div
          aria-hidden="true"
          class="text-primary flex size-17 shrink-0 items-center justify-center rounded-full bg-stone-200/70"
        >
          <svg class="size-7" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M1.75 22.5L0 20.75L12.8125 7.9375C12.4375 7.0625 12.3854 6.07292 12.6562 4.96875C12.9271 3.86458 13.5208 2.875 14.4375 2C15.5417 0.895833 16.7708 0.25 18.125 0.0625C19.4792 -0.125 20.5833 0.208333 21.4375 1.0625C22.2917 1.91667 22.625 3.02083 22.4375 4.375C22.25 5.72917 21.6042 6.95833 20.5 8.0625C19.625 8.97917 18.6354 9.57292 17.5312 9.84375C16.4271 10.1146 15.4375 10.0625 14.5625 9.6875L13 11.25L22.5 20.75L20.75 22.5L11.25 13.0625L1.75 22.5V22.5M5.4375 11.8125L1.6875 8.0625C0.5625 6.9375 0 5.59375 0 4.03125C0 2.46875 0.5625 1.125 1.6875 0L9.4375 7.8125L5.4375 11.8125V11.8125"
              fill="currentColor"
            />
          </svg>
        </div>

        <p class="text-text-secondary text-2xl font-extrabold tracking-tight">${RESTAURANT_NAME}</p>
      </header>

      <div
        class="flex flex-col items-center rounded-2xl border border-menu-surface bg-white p-5 text-center shadow-xs"
      >
        <div
          aria-hidden="true"
          class="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-amber-50 ring-8 ring-amber-50/60"
        >
          <svg
            class="size-10"
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect x="2" y="4" width="22" height="15" rx="2" class="stroke-stone-400" />
            <path d="M13 19v5M8 24h10" class="stroke-stone-400" />
            <rect
              x="19"
              y="11"
              width="11"
              height="17"
              rx="2.2"
              class="stroke-primary fill-amber-50"
            />
            <path d="M23 14.5h3" class="stroke-primary" />
            <circle cx="24.5" cy="24.5" r="0.8" class="fill-primary stroke-none" />
          </svg>
        </div>

        <p
          class="mt-6 inline-flex self-center items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-2xs font-semibold whitespace-nowrap text-primary"
        >
          <span aria-hidden="true" class="size-2 shrink-0 rounded-full bg-amber-600"></span>
          <span>Chỉ hỗ trợ thiết bị di động</span>
        </p>

        <h2
          id="desktop-unsupported-title"
          class="text-text-secondary mt-3.5 text-xl font-extrabold tracking-tight text-balance"
        >
          Không hỗ trợ giao diện màn hình lớn
        </h2>

        <p class="text-text-primary mt-2.5 max-w-md text-xs leading-relaxed text-pretty">
          Trải nghiệm gọi món tại bàn được thiết kế tối ưu cho điện thoại và máy tính bảng cỡ nhỏ.
        </p>

        <div class="bg-menu-surface/75 flex flex-col gap-2.5 mt-6 w-full rounded-xl p-5 text-left">
          <p class="text-text-primary text-xs font-bold">
            Cách tiếp tục gọi món
          </p>
          <ul class="text-text-secondary flex flex-col gap-2 text-xs leading-relaxed">  
            <li class="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                class="text-primary mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold shadow-xs"
              >
                1
              </span>
              <span>Dùng camera điện thoại quét trực tiếp mã QR đặt ngay trên bàn ăn.</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                class="text-primary mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold shadow-xs"
              >
                2
              </span>
              <span>Hoặc sao chép đường dẫn hiện tại để mở trên điện thoại / máy tính bảng.</span>
            </li>
          </ul>
        </div>

        <button
          data-action="copy-current-url"
          class="bg-primary focus-visible:outline-primary active:scale-[0.98] mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3.5 text-xs font-bold whitespace-nowrap text-white shadow-lg transition hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <svg
            aria-hidden="true"
            class="pointer-events-none size-5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>

          <span data-copy-label>${DEFAULT_COPY_LABEL}</span>
        </button>
      </div>
    </div>
  `;

  const copyBtn = section.querySelector<HTMLButtonElement>('[data-action="copy-current-url"]');
  const copyLabel = copyBtn?.querySelector<HTMLSpanElement>('[data-copy-label]');

  if (copyBtn && copyLabel) {
    let resetTimerId: number | null = null;

    const showTemporaryLabel = (text: string): void => {
      if (resetTimerId !== null) {
        window.clearTimeout(resetTimerId);
      }

      copyLabel.textContent = text;
      resetTimerId = window.setTimeout(() => {
        copyLabel.textContent = DEFAULT_COPY_LABEL;
        resetTimerId = null;
      }, COPY_FEEDBACK_MS);
    };

    const handleCopyClick = async (): Promise<void> => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showTemporaryLabel('Đã sao chép đường dẫn!');
      } catch {
        showTemporaryLabel('Chưa sao chép được');
      }
    };

    copyBtn.addEventListener('click', () => {
      void handleCopyClick();
    });
  }

  return section;
}
