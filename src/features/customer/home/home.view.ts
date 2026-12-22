import { ROUTES } from '@/constants/routes.constants';

export function createPageContainer(): HTMLElement {
  const divEl = document.createElement('div');
  divEl.classList = 'bg-menu-surface/50 text-text-primary min-h-dvh lg:hidden';

  const mainEl = document.createElement('main');
  mainEl.classList = 'mx-auto flex w-full flex-col gap-6 px-4 pt-6 pb-38 sm:pt-8 sm:pb-40';

  divEl.append(mainEl);
  return divEl;
}

export function createRestaurantHeader(name: string, slogan: string): HTMLElement {
  const headerEl = document.createElement('header');
  headerEl.classList = 'flex flex-col items-center gap-2 text-center';

  headerEl.innerHTML = `
    <div
      aria-hidden="true"
      class="text-primary bg-menu-surface flex size-14 shrink-0 items-center justify-center rounded-full sm:size-16"
    >
      <svg class="size-6 sm:size-7" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M1.75 22.5L0 20.75L12.8125 7.9375C12.4375 7.0625 12.3854 6.07292 12.6562 4.96875C12.9271 3.86458 13.5208 2.875 14.4375 2C15.5417 0.895833 16.7708 0.25 18.125 0.0625C19.4792 -0.125 20.5833 0.208333 21.4375 1.0625C22.2917 1.91667 22.625 3.02083 22.4375 4.375C22.25 5.72917 21.6042 6.95833 20.5 8.0625C19.625 8.97917 18.6354 9.57292 17.5312 9.84375C16.4271 10.1146 15.4375 10.0625 14.5625 9.6875L13 11.25L22.5 20.75L20.75 22.5L11.25 13.0625L1.75 22.5V22.5M5.4375 11.8125L1.6875 8.0625C0.5625 6.9375 0 5.59375 0 4.03125C0 2.46875 0.5625 1.125 1.6875 0L9.4375 7.8125L5.4375 11.8125V11.8125"
          fill="currentColor"
        />
      </svg>
    </div>

    <p class="text-text-primary text-2xs font-semibold tracking-[0.14em] uppercase">${slogan}</p>

    <h1 class="text-text-secondary text-2xl font-extrabold tracking-tight">${name}</h1>

    <p class="text-text-primary flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-xs">
      <svg class="size-3.5 shrink-0" viewBox="0 0 14 13" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M4.56667 9.88333L6.66667 8.61667L8.76667 9.9L8.21667 7.5L10.0667 5.9L7.63333 5.68333L6.66667 3.41667L5.7 5.66667L3.26667 5.88333L5.11667 7.5L4.56667 9.88333V9.88333M2.55 12.6667L3.63333 7.98333L0 4.83333L4.8 4.41667L6.66667 0L8.53333 4.41667L13.3333 4.83333L9.7 7.98333L10.7833 12.6667L6.66667 10.1833L2.55 12.6667V12.6667M6.66667 6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333V6.83333"
          fill="currentColor"
        />
      </svg>

      <span class="text-text-secondary font-semibold">Ẩm thực Pháp đương đại</span>
      <span aria-hidden="true">•</span>
      <span>Phục vụ tại bàn</span>
    </p>
  `;

  return headerEl;
}

export function createRestaurantCoverImage(
  imageSrc: string,
  width: number,
  height: number,
  restaurantName: string,
): HTMLElement {
  const figureEl = document.createElement('figure');
  figureEl.classList = `bg-menu-surface relative aspect-${width}/${height} w-full overflow-hidden rounded-2xl shadow-sm`;

  figureEl.innerHTML = `
    <img
      src="${imageSrc}"
      alt="Không gian dùng bữa ấm cúng buổi tối tại ${restaurantName}"
      class="size-full object-cover"
      loading="eager"
      decoding="async"
      width="${width}"
      height="${height}"
    />
    <figcaption
      class="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-linear-to-t from-black/80 via-black/35 to-transparent px-3.5 pt-10 pb-3 text-xs font-medium text-white sm:px-4"
    >
      <span aria-hidden="true" class="size-2.5 shrink-0 rounded-full bg-emerald-400"></span>
      <span>Phiên phục vụ bữa tối đã sẵn sàng</span>
    </figcaption>
  `;

  return figureEl;
}

export function createTableInfoSection(tableName: string, areaName: string): HTMLElement {
  const sectionEl = document.createElement('section');
  sectionEl.setAttribute('aria-labelledby', 'table-heading');
  sectionEl.classList = 'flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-xs sm:p-5';

  const tableOverview = createTableOverview(tableName, areaName);
  const cartSyncNotice = createCartSyncNotice();
  const guestCountSelector = createGuestCountSelector();
  sectionEl.append(tableOverview, cartSyncNotice, guestCountSelector);

  return sectionEl;
}

function createGuestCountSelector(): HTMLElement {
  const divEl = document.createElement('div');
  divEl.classList = 'border-menu-surface flex items-center justify-between gap-3 border-t pt-4';

  divEl.innerHTML = `
    <div class="flex min-w-0 flex-1 flex-col gap-0.5">
      <p id="guest-count-label" class="text-text-secondary text-sm font-bold">Số lượng khách dùng bữa</p>
      <p class="text-text-primary text-xs leading-snug">Giúp bếp chuẩn bị khẩu phần chu đáo</p>
    </div>

    <div
      role="group"
      aria-labelledby="guest-count-label"
      class="bg-menu-surface/80 text-text-secondary border-menu-surface flex shrink-0 items-center gap-1 rounded-full border p-1"
    >
      <button
        data-action="decrease-guest"
        aria-label="Giảm số lượng khách"
        class="flex size-10 touch-manipulation items-center justify-center rounded-full bg-white shadow-xs transition active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <svg
          class="pointer-events-none size-4"
          viewBox="0 0 10 2"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 1.33333V0H9.33333V1.33333H0V1.33333" fill="currentColor" />
        </svg>
      </button>

      <output
        data-guest-count
        aria-live="polite"
        class="min-w-7 text-center text-xl font-bold tabular-nums sm:min-w-8"
      >
        1
      </output>

      <button
        data-action="increase-guest"
        aria-label="Tăng số lượng khách"
        class="flex size-10 touch-manipulation items-center justify-center rounded-full bg-white shadow-xs transition active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <svg
          class="pointer-events-none size-4"
          viewBox="0 0 10 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 5.33333H0V4H4V0H5.33333V4H9.33333V5.33333H5.33333V9.33333H4V5.33333V5.33333"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  `;

  return divEl;
}

function createCartSyncNotice(): HTMLElement {
  const divEl = document.createElement('div');
  divEl.classList = 'bg-menu-surface/75 flex items-start gap-2.5 rounded-xl p-3 sm:p-4';

  divEl.innerHTML = `
    <div
      aria-hidden="true"
      class="bg-menu-badge/50 text-primary flex size-8 shrink-0 items-center justify-center rounded-full sm:size-9"
    >
      <svg class="size-4 sm:size-4.5" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M4.5 10.5C4.9125 10.5 5.26562 10.3531 5.55937 10.0594C5.85312 9.76562 6 9.4125 6 9C6 8.5875 5.85312 8.23438 5.55937 7.94063C5.26562 7.64688 4.9125 7.5 4.5 7.5C4.0875 7.5 3.73438 7.64688 3.44062 7.94063C3.14687 8.23438 3 8.5875 3 9C3 9.4125 3.14687 9.76562 3.44062 10.0594C3.73438 10.3531 4.0875 10.5 4.5 10.5V10.5M10.5 10.5C10.9125 10.5 11.2656 10.3531 11.5594 10.0594C11.8531 9.76562 12 9.4125 12 9C12 8.5875 11.8531 8.23438 11.5594 7.94063C11.2656 7.64688 10.9125 7.5 10.5 7.5C10.0875 7.5 9.73438 7.64688 9.44063 7.94063C9.14688 8.23438 9 8.5875 9 9C9 9.4125 9.14688 9.76562 9.44063 10.0594C9.73438 10.3531 10.0875 10.5 10.5 10.5V10.5M7.5 6C7.9125 6 8.26562 5.85312 8.55937 5.55937C8.85312 5.26562 9 4.9125 9 4.5C9 4.0875 8.85312 3.73438 8.55937 3.44062C8.26562 3.14687 7.9125 3 7.5 3C7.0875 3 6.73438 3.14687 6.44063 3.44062C6.14688 3.73438 6 4.0875 6 4.5C6 4.9125 6.14688 5.26562 6.44063 5.55937C6.73438 5.85312 7.0875 6 7.5 6V6M7.5 15C6.4625 15 5.4875 14.8031 4.575 14.4094C3.6625 14.0156 2.86875 13.4812 2.19375 12.8062C1.51875 12.1312 0.984375 11.3375 0.590625 10.425C0.196875 9.5125 0 8.5375 0 7.5C0 6.4625 0.196875 5.4875 0.590625 4.575C0.984375 3.6625 1.51875 2.86875 2.19375 2.19375C2.86875 1.51875 3.6625 0.984375 4.575 0.590625C5.4875 0.196875 6.4625 0 7.5 0C8.5375 0 9.5125 0.196875 10.425 0.590625C11.3375 0.984375 12.1312 1.51875 12.8062 2.19375C13.4812 2.86875 14.0156 3.6625 14.4094 4.575C14.8031 5.4875 15 6.4625 15 7.5C15 8.5375 14.8031 9.5125 14.4094 10.425C14.0156 11.3375 13.4812 12.1312 12.8062 12.8062C12.1312 13.4812 11.3375 14.0156 10.425 14.4094C9.5125 14.8031 8.5375 15 7.5 15V15M7.5 13.5C9.175 13.5 10.5938 12.9188 11.7563 11.7563C12.9188 10.5938 13.5 9.175 13.5 7.5C13.5 5.825 12.9188 4.40625 11.7563 3.24375C10.5938 2.08125 9.175 1.5 7.5 1.5C5.825 1.5 4.40625 2.08125 3.24375 3.24375C2.08125 4.40625 1.5 5.825 1.5 7.5C1.5 9.175 2.08125 10.5938 3.24375 11.7563C4.40625 12.9188 5.825 13.5 7.5 13.5V13.5M7.5 7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5"
          fill="currentColor"
        />
      </svg>
    </div>

    <div class="flex min-w-0 flex-1 flex-col gap-1 text-xs">
      <h3 class="text-text-secondary font-bold">Đồng bộ giỏ hàng theo thời gian thực</h3>
      <p class="text-text-primary leading-relaxed">
        Mọi người cùng quét mã QR tại bàn, cùng xem menu và thêm món vào đơn hàng.
      </p>
    </div>
  `;

  return divEl;
}

function createTableOverview(tableName: string, areaName: string): HTMLElement {
  const divEl = document.createElement('div');
  divEl.classList = 'flex items-start justify-between gap-3';

  divEl.innerHTML = `
    <div class="flex min-w-0 flex-1 flex-col gap-1.5">
      <p
        class="text-2xs text-positive flex items-center self-start gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 font-semibold whitespace-nowrap sm:text-xs"
      >
        <svg class="size-3 shrink-0" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M4.3 7.3L7.825 3.775L7.125 3.075L4.3 5.9L2.875 4.475L2.175 5.175L4.3 7.3V7.3M5 10C4.30833 10 3.65833 9.86875 3.05 9.60625C2.44167 9.34375 1.9125 8.9875 1.4625 8.5375C1.0125 8.0875 0.65625 7.55833 0.39375 6.95C0.13125 6.34167 0 5.69167 0 5C0 4.30833 0.13125 3.65833 0.39375 3.05C0.65625 2.44167 1.0125 1.9125 1.4625 1.4625C1.9125 1.0125 2.44167 0.65625 3.05 0.39375C3.65833 0.13125 4.30833 0 5 0C5.69167 0 6.34167 0.13125 6.95 0.39375C7.55833 0.65625 8.0875 1.0125 8.5375 1.4625C8.9875 1.9125 9.34375 2.44167 9.60625 3.05C9.86875 3.65833 10 4.30833 10 5C10 5.69167 9.86875 6.34167 9.60625 6.95C9.34375 7.55833 8.9875 8.0875 8.5375 8.5375C8.0875 8.9875 7.55833 9.34375 6.95 9.60625C6.34167 9.86875 5.69167 10 5 10V10"
            fill="currentColor"
          />
        </svg>

        <span>Bàn đang sẵn sàng phục vụ</span>
      </p>

      <h2
        id="table-heading"
        data-table-name
        class="text-text-secondary text-2xl font-extrabold tracking-tight"
      >
        ${tableName}
      </h2>

      <p class="text-text-primary flex items-center gap-1.5 text-sm leading-snug">
        <svg class="size-3.5 shrink-0" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M1.54192 3.33333H11.7753L11.2086 1.33333H2.12525L1.54192 3.33333V3.33333M6.65859 2.33333V2.33333V2.33333V2.33333V2.33333V2.33333M9.85859 4.66667H3.47525L3.29192 6H10.0253L9.85859 4.66667V4.66667M1.32525 10.6667L2.14192 4.66667H0.658586C0.436364 4.66667 0.261364 4.57778 0.133586 4.4C0.00580807 4.22222 -0.030303 4.02778 0.0252525 3.81667L0.975253 0.483333C1.0197 0.338889 1.09747 0.222222 1.20859 0.133333C1.3197 0.0444444 1.45303 0 1.60859 0H11.7086C11.8641 0 11.9975 0.0444444 12.1086 0.133333C12.2197 0.222222 12.2975 0.338889 12.3419 0.483333L13.2919 3.81667C13.3475 4.02778 13.3114 4.22222 13.1836 4.4C13.0558 4.57778 12.8808 4.66667 12.6586 4.66667H11.1919L11.9919 10.6667H10.6586L10.2086 7.33333H3.10859L2.65859 10.6667H1.32525V10.6667"
            fill="currentColor"
          />
        </svg>

        <span data-table-location>${areaName}</span>
      </p>
    </div>

    <button
      data-action="show-table-qr"
      aria-label="Xem mã QR của ${tableName} để chia sẻ"
      class="bg-menu-surface/80 text-primary flex size-12 shrink-0 touch-manipulation items-center justify-center rounded-xl transition active:scale-95"
    >
      <svg
        class="pointer-events-none size-5 sm:size-6"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 5V0H5V2H2V5H0V5M0 20V15H2V18H5V20H0V20M15 20V18H18V15H20V20H15V20M18 5V2H15V0H20V5H18V5M15.5 15.5H17V17H15.5V15.5V15.5M15.5 12.5H17V14H15.5V12.5V12.5M14 14H15.5V15.5H14V14V14M12.5 15.5H14V17H12.5V15.5V15.5M11 14H12.5V15.5H11V14V14M14 11H15.5V12.5H14V11V11M12.5 12.5H14V14H12.5V12.5V12.5M11 11H12.5V12.5H11V11V11M17 3V9H11V3H17V3M9 11V17H3V11H9V11M9 3V9H3V3H9V3M7.5 15.5V12.5H4.5V15.5H7.5V15.5M7.5 7.5V4.5H4.5V7.5H7.5V7.5M15.5 7.5V4.5H12.5V7.5H15.5V7.5"
          fill="currentColor"
        />
      </svg>
    </button>
  `;

  return divEl;
}

export function createPreServiceRequestsSection(): HTMLElement {
  const fieldsetEl = document.createElement('fieldset');
  fieldsetEl.classList = 'flex min-w-0 flex-col gap-3';

  fieldsetEl.innerHTML = `
    <div class="flex items-center justify-between gap-2">
      <legend class="text-text-primary text-xs font-bold tracking-wide uppercase">
        Yêu cầu chuẩn bị trước
      </legend>

      <span
        class="text-positive inline-flex shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap"
      >
        <span aria-hidden="true" class="bg-positive size-1.5 rounded-full"></span>
        Miễn phí
      </span>
    </div>

    <div class="grid grid-cols-2 gap-2.5 sm:gap-3">
      <label
        class="group has-checked:border-primary has-checked:bg-primary/5 border-menu-surface relative flex cursor-pointer touch-manipulation flex-col rounded-2xl border bg-white p-3 shadow-xs transition active:scale-[0.98] sm:p-3.5"
      >
        <input
          type="checkbox"
          name="pre-order-requests"
          value="chilled-water"
          data-pre-order-option
          class="sr-only"
        />

        <div class="flex items-start justify-between gap-2">
          <span
            aria-hidden="true"
            class="bg-menu-surface/80 text-primary flex size-9 shrink-0 items-center justify-center rounded-xl sm:size-10"
          >
            <svg
              class="size-4.5 sm:size-5"
              viewBox="0 0 10 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.77462 7.5H2.31629C2.24684 7.66667 2.16351 7.82986 2.06629 7.98958C1.96907 8.14931 1.85101 8.28472 1.71212 8.39583L2.31629 15V15V15H6.77462V15V15L7.37879 8.39583C7.2399 8.27083 7.12184 8.13194 7.02462 7.97917C6.9274 7.82639 6.84407 7.66667 6.77462 7.5V7.5M2.08712 4.16667L1.85795 5.08333C1.95518 5.19444 2.04198 5.3125 2.11837 5.4375C2.19476 5.5625 2.26073 5.69444 2.31629 5.83333H6.77462C6.83018 5.69444 6.89615 5.5625 6.97254 5.4375C7.04893 5.3125 7.13573 5.19444 7.23295 5.08333L7.00379 4.16667H2.08712V4.16667M2.31629 16.6667C1.88573 16.6667 1.51073 16.5243 1.19129 16.2396C0.871843 15.9549 0.691288 15.5972 0.649621 15.1667L0.00378788 7.95833C-0.010101 7.81944 0.0142045 7.69097 0.0767045 7.57292C0.139205 7.45486 0.232955 7.36111 0.357955 7.29167V7.29167C0.469066 7.22222 0.566288 7.13889 0.649621 7.04167C0.732955 6.94444 0.774621 6.82639 0.774621 6.6875C0.774621 6.5625 0.746843 6.44792 0.691288 6.34375C0.635732 6.23958 0.552399 6.15278 0.441288 6.08333V6.08333C0.302399 6.01389 0.198232 5.90625 0.128788 5.76042C0.0593434 5.61458 0.0454545 5.46528 0.0871212 5.3125L0.628788 3.125C0.670455 2.93056 0.767677 2.77778 0.920455 2.66667C1.07323 2.55556 1.24684 2.5 1.44129 2.5H3.71212V1.66667H2.46212V0H6.62879V1.66667H5.37879V2.5H7.64962C7.84407 2.5 8.0142 2.55556 8.16004 2.66667C8.30587 2.77778 8.39962 2.93056 8.44129 3.125L9.00379 5.3125C9.04545 5.46528 9.03157 5.61458 8.96212 5.76042C8.89268 5.90625 8.78851 6.01389 8.64962 6.08333V6.08333C8.53851 6.13889 8.4517 6.21528 8.3892 6.3125C8.3267 6.40972 8.29545 6.52083 8.29545 6.64583C8.29545 6.79861 8.33365 6.92708 8.41004 7.03125C8.48643 7.13542 8.58712 7.22222 8.71212 7.29167V7.29167C8.83712 7.36111 8.93434 7.45486 9.00379 7.57292C9.07323 7.69097 9.10101 7.81944 9.08712 7.95833L8.44129 15.1458C8.39962 15.5764 8.21907 15.9375 7.89962 16.2292C7.58018 16.5208 7.20518 16.6667 6.77462 16.6667H2.31629V16.6667M4.54545 7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5V7.5M4.54545 5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333"
                fill="currentColor"
              />
            </svg>
          </span>

          <span
            aria-hidden="true"
            class="group-has-checked:border-primary group-has-checked:bg-primary flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-stone-300 bg-white transition"
          >
            <svg
              class="size-3 text-white opacity-0 transition group-has-checked:opacity-100"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="3.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
        </div>

        <span class="text-text-secondary mt-3 text-sm leading-snug font-bold"> Nước lọc mát </span>
        <span class="text-text-primary mt-0.5 text-xs leading-snug"> Kèm chanh vàng tươi </span>
      </label>

      <label
        class="group has-checked:border-primary has-checked:bg-primary/5 border-menu-surface relative flex cursor-pointer touch-manipulation flex-col rounded-2xl border bg-white p-3 shadow-xs transition active:scale-[0.98] sm:p-3.5"
      >
        <input
          type="checkbox"
          name="pre-order-requests"
          value="cold-towel"
          data-pre-order-option
          class="sr-only"
        />

        <div class="flex items-start justify-between gap-2">
          <span
            aria-hidden="true"
            class="text-primary bg-menu-surface/80 flex size-9 shrink-0 items-center justify-center rounded-xl sm:size-10"
          >
            <svg
              class="size-4.5 sm:size-5"
              viewBox="0 0 15 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3.33333 16.6667V11.6667H2C1.44444 11.6667 0.972222 11.4722 0.583333 11.0833C0.194444 10.6944 0 10.2222 0 9.66667C0 9.26389 0.111111 8.89236 0.333333 8.55208C0.555556 8.21181 0.847222 7.95833 1.20833 7.79167L6.66667 5.375V4.83333C6.16667 4.65278 5.76389 4.35069 5.45833 3.92708C5.15278 3.50347 5 3.02778 5 2.5C5 1.80556 5.24306 1.21528 5.72917 0.729167C6.21528 0.243056 6.80556 0 7.5 0C8.19444 0 8.78472 0.243056 9.27083 0.729167C9.75694 1.21528 10 1.80556 10 2.5H8.33333C8.33333 2.26389 8.25347 2.06597 8.09375 1.90625C7.93403 1.74653 7.73611 1.66667 7.5 1.66667C7.26389 1.66667 7.06597 1.74653 6.90625 1.90625C6.74653 2.06597 6.66667 2.26389 6.66667 2.5C6.66667 2.73611 6.74653 2.93403 6.90625 3.09375C7.06597 3.25347 7.26389 3.33333 7.5 3.33333C7.73611 3.33333 7.93403 3.41319 8.09375 3.57292C8.25347 3.73264 8.33333 3.93056 8.33333 4.16667V5.375L13.7917 7.79167C14.1528 7.95833 14.4444 8.21181 14.6667 8.55208C14.8889 8.89236 15 9.26389 15 9.66667C15 10.2222 14.8056 10.6944 14.4167 11.0833C14.0278 11.4722 13.5556 11.6667 13 11.6667H11.6667V16.6667H3.33333V16.6667M2 10H3.33333V9.16667H11.6667V10H13C13.0972 10 13.1771 9.96528 13.2396 9.89583C13.3021 9.82639 13.3333 9.73611 13.3333 9.625C13.3333 9.55556 13.316 9.49653 13.2812 9.44792C13.2465 9.39931 13.1944 9.36111 13.125 9.33333L7.5 6.83333L1.875 9.33333C1.80556 9.36111 1.75347 9.39931 1.71875 9.44792C1.68403 9.49653 1.66667 9.55556 1.66667 9.625C1.66667 9.73611 1.69792 9.82639 1.76042 9.89583C1.82292 9.96528 1.90278 10 2 10V10M5 15H10V10.8333H5V15V15M5 10.8333V10.8333H10V10.8333H5V10.8333"
                fill="currentColor"
              />
            </svg>
          </span>

          <span
            aria-hidden="true"
            class="group-has-checked:border-primary group-has-checked:bg-primary flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-stone-300 bg-white transition"
          >
            <svg
              class="size-3 text-white opacity-0 transition group-has-checked:opacity-100"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="3.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
        </div>

        <span class="text-text-secondary mt-3 text-sm leading-snug font-bold"> Khăn lạnh tẩm hương </span>
        <span class="text-text-primary mt-0.5 text-xs leading-snug"> Hương sả & quế </span>
      </label>
    </div>
  `;

  return fieldsetEl;
}

export function createTableActionsSection(tableName: string): HTMLElement {
  const divEl = document.createElement('div');
  divEl.classList =
    'bg-menu-surface/95 border-menu-surface fixed inset-x-0 bottom-0 z-30 border-t p-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] backdrop-blur-md';

  divEl.innerHTML = `
    <div class="mx-auto flex w-full max-w-md flex-col gap-2.5">
      <a
        href="${ROUTES.MENU}"
        data-navigo
        data-action="start-ordering"
        class="bg-primary flex w-full touch-manipulation items-center justify-between gap-3 rounded-full px-5 py-2.5 text-white shadow-lg transition active:scale-[0.98]"
      >
        <span class="flex items-center gap-2.5 text-base font-semibold whitespace-nowrap">
          <svg
            class="pointer-events-none size-5 shrink-0"
            viewBox="0 0 15 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 20V10.85C2.15 10.6167 1.4375 10.15 0.8625 9.45C0.2875 8.75 0 7.93333 0 7V0H2V7H3V0H5V7H6V0H8V7C8 7.93333 7.7125 8.75 7.1375 9.45C6.5625 10.15 5.85 10.6167 5 10.85V20H3V20M13 20V12H10V5C10 3.61667 10.4875 2.4375 11.4625 1.4625C12.4375 0.4875 13.6167 0 15 0V20H13V20"
              fill="currentColor"
            />
          </svg>

          <span>Xem Menu & Đặt món</span>
        </span>

        <span
          aria-hidden="true"
          class="flex size-8 sm:size-10 shrink-0 items-center justify-center rounded-full bg-white/15"
        >
          <svg
            class="size-4 sm:size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </span>
      </a>

      <button
        data-action="call-staff"
        class="text-text-primary bg-menu-surface flex w-full touch-manipulation items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold whitespace-nowrap shadow-sm transition active:scale-[0.98]"
      >
        <svg
          class="pointer-events-none size-4 shrink-0"
          viewBox="0 0 12 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 12.75V11.25H1.5V6C1.5 4.9625 1.8125 4.04063 2.4375 3.23438C3.0625 2.42812 3.875 1.9 4.875 1.65V1.125C4.875 0.8125 4.98438 0.546875 5.20312 0.328125C5.42188 0.109375 5.6875 0 6 0C6.3125 0 6.57812 0.109375 6.79688 0.328125C7.01562 0.546875 7.125 0.8125 7.125 1.125V1.65C8.125 1.9 8.9375 2.42812 9.5625 3.23438C10.1875 4.04063 10.5 4.9625 10.5 6V11.25H12V12.75H0V12.75M6 7.125V7.125V7.125V7.125V7.125V7.125V7.125V7.125V7.125M6 15C5.5875 15 5.23438 14.8531 4.94063 14.5594C4.64688 14.2656 4.5 13.9125 4.5 13.5H7.5C7.5 13.9125 7.35312 14.2656 7.05937 14.5594C6.76562 14.8531 6.4125 15 6 15V15M3 11.25H9V6C9 5.175 8.70625 4.46875 8.11875 3.88125C7.53125 3.29375 6.825 3 6 3C5.175 3 4.46875 3.29375 3.88125 3.88125C3.29375 4.46875 3 5.175 3 6V11.25V11.25"
            fill="currentColor"
          />
        </svg>

        <span>Gọi nhân viên tới <span data-table-label>${tableName}</span></span>
      </button>
    </div>
  `;

  return divEl;
}

export function getSkeletonHTML(): string {
  return `
    <div class="bg-menu-surface/50 text-text-primary min-h-dvh">
      <main
        aria-busy="true"
        class="mx-auto flex w-full flex-col gap-6 px-4 pt-6 pb-38 sm:pt-8 sm:pb-40"
      >
        <span role="status" class="sr-only">Đang tải thông tin bàn...</span>

        <header aria-hidden="true" class="flex flex-col items-center gap-2 text-center">
          <div class="size-14 shrink-0 animate-pulse rounded-full bg-stone-200/90 sm:size-16"></div>

          <div class="h-3.5 w-36 max-w-full animate-pulse rounded-full bg-stone-200/90"></div>

          <div class="h-8 w-36 max-w-full animate-pulse rounded-lg bg-stone-200/90"></div>

          <div class="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
            <div class="size-3.5 shrink-0 animate-pulse rounded-full bg-stone-200/90"></div>
            <div class="h-4 w-36 animate-pulse rounded-md bg-stone-200/90"></div>
            <div class="size-1 shrink-0 rounded-full bg-stone-200/90"></div>
            <div class="h-4 w-24 animate-pulse rounded-md bg-stone-200/90"></div>
          </div>
        </header>

        <div
          aria-hidden="true"
          class="bg-menu-surface relative aspect-1280/854 w-full overflow-hidden rounded-2xl shadow-sm"
        >
          <div class="size-full animate-pulse bg-stone-200/90"></div>
          <div class="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-linear-to-t from-black/25 via-black/10 to-transparent px-3.5 pt-10 pb-3 sm:px-4">
            <div class="size-2.5 shrink-0 animate-pulse rounded-full bg-white/70"></div>
            <div class="h-4 w-48 max-w-full animate-pulse rounded-md bg-white/70"></div>
          </div>
        </div>

        <section
          aria-hidden="true"
          class="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-xs sm:p-5"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex min-w-0 flex-1 flex-col gap-1.5">
              <div class="bg-menu-surface/75 flex items-center gap-1.5 self-start rounded-full px-2.5 py-1">
                <div class="size-3 shrink-0 animate-pulse rounded-full bg-stone-300/60"></div>
                <div class="h-3.5 w-32 animate-pulse rounded-full bg-stone-300/60 sm:h-4 sm:w-40"></div>
              </div>

              <div class="h-8 w-28 max-w-full animate-pulse rounded-lg bg-stone-200/80"></div>

              <div class="flex items-center gap-1.5">
                <div class="size-3.5 shrink-0 animate-pulse rounded-md bg-stone-200/80"></div>
                <div class="h-5 w-24 animate-pulse rounded-md bg-stone-200/80"></div>
              </div>
            </div>

            <div class="bg-menu-surface/80 flex size-12 shrink-0 items-center justify-center rounded-xl">
              <div class="size-5 animate-pulse rounded-md bg-stone-300/60 sm:size-6"></div>
            </div>
          </div>

          <div class="bg-menu-surface/75 flex items-start gap-2.5 rounded-xl p-3 sm:p-4">
            <div class="size-8 shrink-0 animate-pulse rounded-full bg-stone-300/60 sm:size-9"></div>

            <div class="flex min-w-0 flex-1 flex-col gap-1">
              <div class="h-4 w-52 max-w-[85%] animate-pulse rounded-md bg-stone-300/60"></div>
              <div class="flex flex-col gap-1.5 py-0.5">
                <div class="h-3.5 w-full animate-pulse rounded-md bg-stone-300/60 sm:w-4/5 sm:max-w-md"></div>
                <div class="h-3.5 w-4/5 animate-pulse rounded-md bg-stone-300/60 sm:hidden"></div>
              </div>
            </div>
          </div>

          <div class="border-menu-surface flex items-center justify-between gap-3 border-t pt-4">
            <div class="flex min-w-0 flex-1 flex-col gap-0.5">
              <div class="h-5 w-44 max-w-full animate-pulse rounded-md bg-stone-200/80"></div>
              <div class="h-4 w-52 max-w-full animate-pulse rounded-md bg-stone-200/80"></div>
            </div>

            <div class="bg-menu-surface/80 border-menu-surface flex shrink-0 items-center gap-1 rounded-full border p-1">
              <div class="flex size-10 items-center justify-center rounded-full bg-white shadow-xs">
                <div class="h-0.5 w-2.5 animate-pulse rounded-full bg-stone-300/70"></div>
              </div>

              <div class="flex min-w-7 items-center justify-center sm:min-w-8">
                <div class="h-7 w-4 animate-pulse rounded-md bg-stone-300/60"></div>
              </div>

              <div class="flex size-10 items-center justify-center rounded-full bg-white shadow-xs">
                <div class="size-3 animate-pulse rounded-xs bg-stone-300/70"></div>
              </div>
            </div>
          </div>
        </section>

        <div aria-hidden="true" class="flex min-w-0 flex-col gap-3">
          <div class="flex items-center justify-between gap-2">
            <div class="h-4 w-44 max-w-[70%] animate-pulse rounded-md bg-stone-200/90"></div>
            <div class="inline-flex shrink-0 items-center gap-1">
              <div class="size-1.5 animate-pulse rounded-full bg-stone-200/90"></div>
              <div class="h-4 w-14 animate-pulse rounded-md bg-stone-200/90"></div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2.5 sm:gap-3">
            <div class="border-menu-surface flex flex-col rounded-2xl border bg-white p-3 shadow-xs sm:p-3.5">
              <div class="flex items-start justify-between gap-2">
                <div class="bg-menu-surface/80 flex size-9 shrink-0 items-center justify-center rounded-xl sm:size-10">
                  <div class="size-4.5 animate-pulse rounded-md bg-stone-300/60 sm:size-5"></div>
                </div>
                <div class="size-5 shrink-0 animate-pulse rounded-full border-2 border-stone-200 bg-white"></div>
              </div>

              <div class="mt-3 h-5 w-4/5 animate-pulse rounded-md bg-stone-200/80"></div>
              <div class="mt-0.5 h-4 w-3/5 animate-pulse rounded-md bg-stone-200/80"></div>
            </div>

            <div class="border-menu-surface flex flex-col rounded-2xl border bg-white p-3 shadow-xs sm:p-3.5">
              <div class="flex items-start justify-between gap-2">
                <div class="bg-menu-surface/80 flex size-9 shrink-0 items-center justify-center rounded-xl sm:size-10">
                  <div class="size-4.5 animate-pulse rounded-md bg-stone-300/60 sm:size-5"></div>
                </div>
                <div class="size-5 shrink-0 animate-pulse rounded-full border-2 border-stone-200 bg-white"></div>
              </div>

              <div class="mt-3 h-5 w-11/12 animate-pulse rounded-md bg-stone-200/80"></div>
              <div class="mt-0.5 h-4 w-1/2 animate-pulse rounded-md bg-stone-200/80"></div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          class="bg-menu-surface/95 border-menu-surface fixed inset-x-0 bottom-0 z-30 border-t p-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] backdrop-blur-md"
        >
          <div class="mx-auto flex w-full max-w-md flex-col gap-2.5">
            <div class="flex w-full items-center justify-between gap-3 rounded-full bg-stone-300/70 px-5 py-2.5 shadow-lg">
              <div class="flex min-w-0 items-center gap-2.5">
                <div class="size-5 shrink-0 animate-pulse rounded-md bg-white/75"></div>
                <div class="h-6 w-40 max-w-full animate-pulse rounded-md bg-white/75"></div>
              </div>

              <div class="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/40 sm:size-10">
                <div class="size-4 animate-pulse rounded-full bg-white/75 sm:size-5"></div>
              </div>
            </div>

            <div class="bg-menu-surface flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 shadow-sm">
              <div class="size-4 shrink-0 animate-pulse rounded-md bg-stone-300/60"></div>
              <div class="h-5 w-44 max-w-full animate-pulse rounded-md bg-stone-300/60"></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  `;
}

export function getInvalidQrUI(message: string): string {
  return `
    <div class="bg-menu-surface/50 text-text-primary flex min-h-dvh flex-col">
      <main
        class="mx-auto flex w-full justify-center max-w-md flex-1 flex-col gap-6 px-4 pt-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:max-w-lg sm:justify-center sm:py-12"
      >
        <div class="flex flex-col gap-5">
          <section
            role="alert"
            aria-labelledby="qr-error-title"
            class="flex flex-col items-center rounded-2xl border border-stone-200/70 bg-white p-5 text-center shadow-xs sm:p-7"
          >
            <div
              aria-hidden="true"
              class="text-text-secondary flex size-16 shrink-0 items-center justify-center rounded-2xl bg-rose-50 ring-8 ring-rose-50/60 sm:size-18"
            >
              <svg
                class="size-9 sm:size-10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect width="5" height="5" x="3" y="3" rx="1" />
                <rect width="5" height="5" x="16" y="3" rx="1" />
                <rect width="5" height="5" x="3" y="16" rx="1" />
                <path d="M12 3v3" />
                <path d="M12 10h.01" />
                <path d="M3 12h3" />
                <path d="M10 12h.01" />
                <path d="M12 18v3" />
                <circle cx="17.5" cy="17.5" r="4" class="fill-rose-50 stroke-primary" />
                <path d="m16 16 3 3" class="stroke-primary" />
                <path d="m19 16-3 3" class="stroke-primary" />
              </svg>
            </div>

            <p
              data-error-badge
              class="mt-5 inline-flex self-center items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 font-semibold whitespace-nowrap text-primary text-xs"
            >
              <span aria-hidden="true" class="size-1.5 shrink-0 rounded-full bg-primary"></span>
              <span>Mã QR không hợp lệ</span>
            </p>

            <h1
              id="qr-error-title"
              data-error-title
              class="text-text-secondary mt-3 text-xl font-extrabold tracking-tight text-balance"
            >
              Không thể xác nhận bàn ăn
            </h1>

            <p
              data-error-message
              class="text-text-secondary mt-2 max-w-sm text-sm leading-relaxed text-pretty"
            >
              Mã QR bạn vừa quét không tồn tại, đã được làm mới hoặc đường dẫn bị thiếu ký tự.
            </p>

            <div class="bg-menu-surface/75 mt-5 w-full rounded-xl p-4 text-left sm:p-4.5">
              <h2 class="text-text-primary text-lg font-bold">
                Bạn có thể thử
              </h2>
              <ul class="text-text-secondary mt-2.5 flex flex-col gap-2 text-xs leading-relaxed">
                <li class="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    class="text-primary mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold shadow-xs"
                  >
                    1
                  </span>
                  <span>Mở camera điện thoại và quét lại mã QR đặt ngay trên bàn.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    class="text-primary mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold shadow-xs"
                  >
                    2
                  </span>
                  <span>Nếu vẫn gặp lỗi, vui lòng báo nhân viên để được kiểm tra.</span>
                </li>
              </ul>
            </div>

            <p
              data-error-code
              class="text-text-secondary/80 mt-4 font-mono text-xs tabular-nums"
            >
              Lỗi: ${message}
            </p>
          </section>
        </div>

        <p class="text-text-secondary mt-1 text-center text-sm font-medium leading-snug">
          Cần gọi món ngay? Vui lòng nhờ nhân viên hỗ trợ trực tiếp tại bàn.
        </p>
        </div>
      </main>
    </div>
  `;
}
