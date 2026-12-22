import { ROUTES } from '@/constants/routes.constants';

export function getBottomNavHTML(): string {
  return `
    <nav aria-label="Main navigation" class="bg-header-footer-bg fixed inset-x-0 bottom-0 z-40 lg:hidden">
        <div class="@container container">
          <ul class="text-text-primary grid grid-cols-3 @xs:grid-cols-4">
          <li>
            <a
              href="${ROUTES.MENU}"
              data-navigo
              class="aria-[current=page]:text-primary flex min-h-16 flex-col items-center justify-center gap-1 px-1 py-2 text-xs font-semibold transition active:scale-95 aria-[current=page]:font-bold"
            >
              <svg
                class="size-5"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.4 18L0 16.6L10.25 6.35C9.95 5.65 9.90833 4.85833 10.125 3.975C10.3417 3.09167 10.8167 2.3 11.55 1.6C12.4333 0.716667 13.4167 0.2 14.5 0.05C15.5833 -0.1 16.4667 0.166667 17.15 0.85C17.8333 1.53333 18.1 2.41667 17.95 3.5C17.8 4.58333 17.2833 5.56667 16.4 6.45C15.7 7.18333 14.9083 7.65833 14.025 7.875C13.1417 8.09167 12.35 8.05 11.65 7.75L10.4 9L18 16.6L16.6 18L9 10.45L1.4 18V18M4.35 9.45L1.35 6.45C0.45 5.55 0 4.475 0 3.225C0 1.975 0.45 0.9 1.35 0L7.55 6.25L4.35 9.45V9.45"
                  fill="currentColor"
                />
              </svg>

              <span>Thực đơn</span>
            </a>
          </li>

          <li>
            <a
              href="${ROUTES.CART}"
              data-navigo
              class="aria-[current=page]:text-primary flex min-h-16 flex-col items-center justify-center gap-1 px-1 py-2 text-xs font-semibold transition active:scale-95 aria-[current=page]:font-bold"
            >
              <span class="relative inline-flex">
                <svg
                  class="size-5"
                  width="16"
                  height="20"
                  viewBox="0 0 16 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 20C1.45 20 0.979167 19.8042 0.5875 19.4125C0.195833 19.0208 0 18.55 0 18V6C0 5.45 0.195833 4.97917 0.5875 4.5875C0.979167 4.19583 1.45 4 2 4H4V4C4 2.9 4.39167 1.95833 5.175 1.175C5.95833 0.391667 6.9 0 8 0C9.1 0 10.0417 0.391667 10.825 1.175C11.6083 1.95833 12 2.9 12 4V4H14C14.55 4 15.0208 4.19583 15.4125 4.5875C15.8042 4.97917 16 5.45 16 6V18C16 18.55 15.8042 19.0208 15.4125 19.4125C15.0208 19.8042 14.55 20 14 20H2V20M2 18H14V18V18V6V6V6H12V8C12 8.28333 11.9042 8.52083 11.7125 8.7125C11.5208 8.90417 11.2833 9 11 9C10.7167 9 10.4792 8.90417 10.2875 8.7125C10.0958 8.52083 10 8.28333 10 8V6H6V8C6 8.28333 5.90417 8.52083 5.7125 8.7125C5.52083 8.90417 5.28333 9 5 9C4.71667 9 4.47917 8.90417 4.2875 8.7125C4.09583 8.52083 4 8.28333 4 8V6H2V6V6V18V18V18V18M6 4H10V4C10 3.45 9.80417 2.97917 9.4125 2.5875C9.02083 2.19583 8.55 2 8 2C7.45 2 6.97917 2.19583 6.5875 2.5875C6.19583 2.97917 6 3.45 6 4V4V4M2 18V18V18V18V6V6V6V6V6V6V18V18V18V18"
                    fill="currentColor"
                  />
                </svg>

                <span
                  data-cart-badge
                  aria-live="polite"
                  class="bg-primary absolute -top-1.5 -right-2.5 hidden size-4.5 items-center justify-center rounded-full text-3xs leading-none font-bold text-white"
                ></span>
              </span>
              <span>Giỏ hàng</span>
            </a>
          </li>

          <li>
            <a
              href="${ROUTES.TRACKING}"
              data-navigo
              class="aria-[current=page]:text-primary flex min-h-16 flex-col items-center justify-center gap-1 px-1 py-2 text-xs font-semibold transition active:scale-95 aria-[current=page]:font-bold"
            >
              <svg
                class="size-5"
                width="18"
                height="20"
                viewBox="0 0 18 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3 20C2.16667 20 1.45833 19.7083 0.875 19.125C0.291667 18.5417 0 17.8333 0 17V14H3V0L4.5 1.5L6 0L7.5 1.5L9 0L10.5 1.5L12 0L13.5 1.5L15 0L16.5 1.5L18 0V17C18 17.8333 17.7083 18.5417 17.125 19.125C16.5417 19.7083 15.8333 20 15 20H3V20M15 18C15.2833 18 15.5208 17.9042 15.7125 17.7125C15.9042 17.5208 16 17.2833 16 17V3H5V14H14V17C14 17.2833 14.0958 17.5208 14.2875 17.7125C14.4792 17.9042 14.7167 18 15 18V18M6 7V5H12V7H6V7M6 10V8H12V10H6V10M14 7C13.7167 7 13.4792 6.90417 13.2875 6.7125C13.0958 6.52083 13 6.28333 13 6C13 5.71667 13.0958 5.47917 13.2875 5.2875C13.4792 5.09583 13.7167 5 14 5C14.2833 5 14.5208 5.09583 14.7125 5.2875C14.9042 5.47917 15 5.71667 15 6C15 6.28333 14.9042 6.52083 14.7125 6.7125C14.5208 6.90417 14.2833 7 14 7V7M14 10C13.7167 10 13.4792 9.90417 13.2875 9.7125C13.0958 9.52083 13 9.28333 13 9C13 8.71667 13.0958 8.47917 13.2875 8.2875C13.4792 8.09583 13.7167 8 14 8C14.2833 8 14.5208 8.09583 14.7125 8.2875C14.9042 8.47917 15 8.71667 15 9C15 9.28333 14.9042 9.52083 14.7125 9.7125C14.5208 9.90417 14.2833 10 14 10V10M3 18H12V16H2V17C2 17.2833 2.09583 17.5208 2.2875 17.7125C2.47917 17.9042 2.71667 18 3 18V18M2 18C2 18 2 17.9042 2 17.7125C2 17.5208 2 17.2833 2 17V16V16V18V18V18"
                  fill="currentColor"
                />
              </svg>

              <span>Đơn đã đặt</span>
            </a>
          </li>

          <li class="hidden @xs:block">
            <button
              data-action="open-support"
              class="aria-[current=page]:text-primary flex min-h-16 w-full flex-col items-center justify-center gap-1 px-1 py-2 text-xs font-semibold transition active:scale-95 aria-[current=page]:font-bold"
            >
              <svg
                class="size-5"
                width="20"
                height="15"
                viewBox="0 0 20 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 15V13H20V15H0V15M1 12V11C1 8.86667 1.65417 6.98333 2.9625 5.35C4.27083 3.71667 5.95 2.68333 8 2.25V2C8 1.45 8.19583 0.979167 8.5875 0.5875C8.97917 0.195833 9.45 0 10 0C10.55 0 11.0208 0.195833 11.4125 0.5875C11.8042 0.979167 12 1.45 12 2V2.25C14.0667 2.68333 15.75 3.71667 17.05 5.35C18.35 6.98333 19 8.86667 19 11V12H1V12M3.05 10H16.95C16.7167 8.26667 15.9417 6.83333 14.625 5.7C13.3083 4.56667 11.7667 4 10 4C8.23333 4 6.69583 4.56667 5.3875 5.7C4.07917 6.83333 3.3 8.26667 3.05 10V10M10 10V10V10V10V10V10V10"
                  fill="#5A4138"
                />
              </svg>

              <span>Hỗ trợ</span>
            </button>
          </li>
        </ul>
        </div>
      </nav>
  `;
}

export function updateActiveBottomNav(root: HTMLElement, activePath: string): void {
  const navLinks = root.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Main navigation"] a[data-navigo]');

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === activePath) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}
