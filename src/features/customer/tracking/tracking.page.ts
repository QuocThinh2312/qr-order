import { updateActiveBottomNav } from '@/components/customer/bottom-nav';
import { mountCustomerLayout } from '@/layouts/customer.layout';
import { ROUTES } from '@/constants/routes.constants';

export function mountTrackingPage(root: HTMLElement): void {
  const mainEl = mountCustomerLayout(root);
  updateActiveBottomNav(root, ROUTES.TRACKING);

  mainEl.innerHTML = `
    <section
          aria-labelledby="tracking-heading"
          class="border-menu-surface/80 flex flex-col gap-4 rounded-2xl border bg-white p-4 shadow-xs sm:p-5"
        >
          <div class="flex items-start gap-3.5 sm:gap-4">
            <div
              aria-hidden="true"
              class="bg-positive flex size-12 shrink-0 items-center justify-center rounded-full text-white sm:size-14"
            >
              <svg class="size-6 sm:size-7" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M10.0333 17.0333L18.2583 8.80833L16.625 7.175L10.0333 13.7667L6.70833 10.4417L5.075 12.075L10.0333 17.0333V17.0333M11.6667 23.3333C10.0528 23.3333 8.53611 23.0271 7.11667 22.4146C5.69722 21.8021 4.4625 20.9708 3.4125 19.9208C2.3625 18.8708 1.53125 17.6361 0.91875 16.2167C0.30625 14.7972 0 13.2806 0 11.6667C0 10.0528 0.30625 8.53611 0.91875 7.11667C1.53125 5.69722 2.3625 4.4625 3.4125 3.4125C4.4625 2.3625 5.69722 1.53125 7.11667 0.91875C8.53611 0.30625 10.0528 0 11.6667 0C13.2806 0 14.7972 0.30625 16.2167 0.91875C17.6361 1.53125 18.8708 2.3625 19.9208 3.4125C20.9708 4.4625 21.8021 5.69722 22.4146 7.11667C23.0271 8.53611 23.3333 10.0528 23.3333 11.6667C23.3333 13.2806 23.0271 14.7972 22.4146 16.2167C21.8021 17.6361 20.9708 18.8708 19.9208 19.9208C18.8708 20.9708 17.6361 21.8021 16.2167 22.4146C14.7972 23.0271 13.2806 23.3333 11.6667 23.3333V23.3333"
                  fill="currentColor"
                />
              </svg>
            </div>

            <div class="flex min-w-0 flex-1 flex-col items-start gap-1.5">
              <span
                role="status"
                aria-live="polite"
                data-order-status
                class="text-2xs text-positive inline-flex items-center gap-1.5 rounded-full bg-emerald-200 px-2.5 py-0.5 font-bold tracking-wide uppercase"
              >
                <span aria-hidden="true" class="bg-positive size-1.5 rounded-full"></span>
                Đã tiếp nhận
              </span>

              <h1 id="tracking-heading" class="text-t ext-secondary text-xl leading-snug font-bold">
                Đơn hàng <span data-order-code>#ORD-802</span> đã được gửi đến Bếp!
              </h1>

              <p class="text-text-primary text-xs">
                <span data-table-label>Bàn 20</span>
                <span aria-hidden="true" class="mx-0.5">•</span>
                <span data-area-label>Khu vực 1</span>
                <span aria-hidden="true" class="mx-0.5">•</span>
                Gửi lúc
                <time datetime="19:35" data-order-time class="text-text-secondary font-semibold tabular-nums"
                  >19:35</time
                >
              </p>
            </div>
          </div>

          <div class="bg-menu-surface flex items-center gap-3 rounded-2xl px-3.5 py-3 sm:px-4">
            <svg
              class="text-primary size-5 shrink-0"
              viewBox="0 0 16 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.7621 9.58333C1.87321 9.44444 1.95654 9.27431 2.0121 9.07292C2.06765 8.87153 2.09543 8.625 2.09543 8.33333C2.09543 7.91667 1.95654 7.38889 1.67876 6.75C1.40099 6.11111 1.2621 5.63194 1.2621 5.3125C1.2621 5.14583 1.27946 4.97222 1.31418 4.79167C1.3489 4.61111 1.44265 4.40278 1.59543 4.16667H2.84543C2.69265 4.40278 2.5989 4.61111 2.56418 4.79167C2.52946 4.97222 2.5121 5.14583 2.5121 5.3125C2.5121 5.63194 2.65099 6.11111 2.92876 6.75C3.20654 7.38889 3.34543 7.91667 3.34543 8.33333C3.34543 8.625 3.31765 8.86458 3.2621 9.05208C3.20654 9.23958 3.12321 9.41667 3.0121 9.58333H1.7621V9.58333M7.17876 9.58333C7.28987 9.44444 7.37321 9.27431 7.42876 9.07292C7.48432 8.87153 7.5121 8.625 7.5121 8.33333C7.5121 7.91667 7.37321 7.38889 7.09543 6.75C6.81765 6.11111 6.67876 5.63194 6.67876 5.3125C6.67876 5.14583 6.69612 4.97222 6.73085 4.79167C6.76557 4.61111 6.85932 4.40278 7.0121 4.16667H8.2621C8.10932 4.40278 8.01557 4.61111 7.98085 4.79167C7.94612 4.97222 7.92876 5.14583 7.92876 5.3125C7.92876 5.63194 8.06765 6.11111 8.34543 6.75C8.62321 7.38889 8.7621 7.91667 8.7621 8.33333C8.7621 8.625 8.73432 8.86458 8.67876 9.05208C8.62321 9.23958 8.53987 9.41667 8.42876 9.58333H7.17876V9.58333M4.47043 9.58333C4.58154 9.44444 4.66487 9.27431 4.72043 9.07292C4.77599 8.87153 4.80376 8.625 4.80376 8.33333C4.80376 7.91667 4.66487 7.38889 4.3871 6.75C4.10932 6.11111 3.97043 5.63194 3.97043 5.3125C3.97043 5.14583 3.98779 4.97222 4.02251 4.79167C4.05724 4.61111 4.15099 4.40278 4.30376 4.16667H5.55376C5.40099 4.40278 5.30724 4.61111 5.27251 4.79167C5.23779 4.97222 5.22043 5.14583 5.22043 5.3125C5.22043 5.63194 5.35932 6.11111 5.6371 6.75C5.91487 7.38889 6.05376 7.91667 6.05376 8.33333C6.05376 8.625 6.02599 8.86458 5.97043 9.05208C5.91487 9.23958 5.83154 9.41667 5.72043 9.58333H4.47043V9.58333M5.6371 16.6667C4.23432 16.6667 2.99821 16.1979 1.92876 15.2604C0.859319 14.3229 0.22043 13.1597 0.0120968 11.7708C-0.0295699 11.5208 0.0364023 11.3021 0.210013 11.1146C0.383625 10.9271 0.59543 10.8333 0.84543 10.8333H9.61626L10.5329 2.20833C10.6024 1.58333 10.8697 1.05903 11.335 0.635417C11.8003 0.211806 12.3593 0 13.0121 0C13.7065 0 14.2968 0.243056 14.7829 0.729167C15.269 1.21528 15.5121 1.80556 15.5121 2.5C15.5121 2.69444 15.4947 2.95139 15.46 3.27083C15.4253 3.59028 15.4079 3.75 15.4079 3.75L13.7621 3.54167C13.7621 3.54167 13.776 3.39931 13.8038 3.11458C13.8315 2.82986 13.8454 2.625 13.8454 2.5C13.8454 2.26389 13.7656 2.06597 13.6058 1.90625C13.4461 1.74653 13.2482 1.66667 13.0121 1.66667C12.7899 1.66667 12.6024 1.73958 12.4496 1.88542C12.2968 2.03125 12.2065 2.20833 12.1788 2.41667L11.2204 11.4792C11.0677 12.9514 10.4635 14.184 9.40793 15.1771C8.35238 16.1701 7.09543 16.6667 5.6371 16.6667V16.6667M5.6371 15C6.45654 15 7.19265 14.7708 7.84543 14.3125C8.49821 13.8542 8.97043 13.25 9.2621 12.5H1.9496C2.26904 13.25 2.75862 13.8542 3.41835 14.3125C4.07807 14.7708 4.81765 15 5.6371 15V15M5.6371 12.5V12.5V12.5V12.5V12.5V12.5V12.5"
                fill="currentColor"
              />
            </svg>

            <p class="text-text-primary text-xs leading-relaxed">Món ăn sẽ được phục vụ tận bàn ngay khi hoàn thành.</p>
          </div>
        </section>

        <section
          aria-labelledby="progress-heading"
          class="border-menu-surface/80 flex flex-col gap-4 rounded-2xl border bg-white p-4 shadow-xs sm:p-5"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 id="progress-heading" class="text-text-secondary text-lg font-bold">Tiến độ chuẩn bị</h2>

            <span
              data-eta-label
              class="bg-menu-badge text-2xs text-text-secondary inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold sm:px-3"
            >
              <svg class="size-3.5 shrink-0" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M6.66667 9.33333C5.93333 9.33333 5.30556 9.07222 4.78333 8.55C4.26111 8.02778 4 7.4 4 6.66667C4 5.93333 4.26111 5.30556 4.78333 4.78333C5.30556 4.26111 5.93333 4 6.66667 4C7.4 4 8.02778 4.26111 8.55 4.78333C9.07222 5.30556 9.33333 5.93333 9.33333 6.66667C9.33333 7.4 9.07222 8.02778 8.55 8.55C8.02778 9.07222 7.4 9.33333 6.66667 9.33333V9.33333M6.66667 8C7.03333 8 7.34722 7.86944 7.60833 7.60833C7.86944 7.34722 8 7.03333 8 6.66667C8 6.3 7.86944 5.98611 7.60833 5.725C7.34722 5.46389 7.03333 5.33333 6.66667 5.33333C6.3 5.33333 5.98611 5.46389 5.725 5.725C5.46389 5.98611 5.33333 6.3 5.33333 6.66667C5.33333 7.03333 5.46389 7.34722 5.725 7.60833C5.98611 7.86944 6.3 8 6.66667 8V8M9.68333 13.3333C9.88333 12.7111 10.0333 12.1556 10.1333 11.6667C10.2333 11.1778 10.3111 10.7889 10.3667 10.5C9.88889 10.9667 9.33333 11.3333 8.7 11.6C8.06667 11.8667 7.38889 12 6.66667 12C5.15556 12 3.83056 11.8972 2.69167 11.6917C1.55278 11.4861 0.655556 11.2889 0 11.1V9.68333C0.622222 9.88333 1.17778 10.0333 1.66667 10.1333C2.15556 10.2333 2.54444 10.3111 2.83333 10.3667C2.36667 9.88889 2 9.33333 1.73333 8.7C1.46667 8.06667 1.33333 7.38889 1.33333 6.66667C1.33333 5.14444 1.43611 3.81667 1.64167 2.68333C1.84722 1.55 2.04444 0.655556 2.23333 0H3.65C3.45 0.622222 3.29722 1.17778 3.19167 1.66667C3.08611 2.15556 3.01111 2.54444 2.96667 2.83333C3.44444 2.36667 4 2 4.63333 1.73333C5.26667 1.46667 5.94444 1.33333 6.66667 1.33333C8.18889 1.33333 9.51667 1.43611 10.65 1.64167C11.7833 1.84722 12.6778 2.04444 13.3333 2.23333V3.65C12.7111 3.45 12.1556 3.29722 11.6667 3.19167C11.1778 3.08611 10.7889 3.01111 10.5 2.96667C10.9667 3.44444 11.3333 4 11.6 4.63333C11.8667 5.26667 12 5.94444 12 6.66667C12 8.18889 11.8972 9.51667 11.6917 10.65C11.4861 11.7833 11.2889 12.6778 11.1 13.3333H9.68333V13.3333M6.66667 10.6667C7.77778 10.6667 8.72222 10.2778 9.5 9.5C10.2778 8.72222 10.6667 7.77778 10.6667 6.66667C10.6667 5.55556 10.2778 4.61111 9.5 3.83333C8.72222 3.05556 7.77778 2.66667 6.66667 2.66667C5.55556 2.66667 4.61111 3.05556 3.83333 3.83333C3.05556 4.61111 2.66667 5.55556 2.66667 6.66667C2.66667 7.77778 3.05556 8.72222 3.83333 9.5C4.61111 10.2778 5.55556 10.6667 6.66667 10.6667V10.6667"
                  fill="currentColor"
                />
              </svg>

              Dự kiến: ~15 phút
            </span>
          </div>

          <ol aria-label="Các bước chuẩn bị đơn hàng" class="flex flex-col">
            <li class="flex items-stretch gap-3">
              <div aria-hidden="true" class="flex w-8 shrink-0 flex-col items-center">
                <span
                  class="bg-primary relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full text-white sm:size-7"
                >
                  <svg
                    class="size-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>

                <span class="bg-primary w-0.5 flex-1"></span>
              </div>

              <div class="text-text-primary flex min-w-0 flex-1 flex-col gap-0.5 pb-2.5 text-xs">
                <div class="flex items-baseline justify-between gap-2">
                  <h3 class="text-text-secondary text-sm font-bold">Đã gửi đơn hàng</h3>
                  <time datetime="19:35" class="shrink-0 tabular-nums">19:35</time>
                </div>

                <p class="leading-relaxed">Hệ thống Bàn 20 đã gửi đơn tới bếp</p>
              </div>
            </li>

            <li aria-current="step" class="flex items-stretch gap-3">
              <div aria-hidden="true" class="flex w-8 shrink-0 flex-col items-center">
                <span class="bg-primary w-0.5 flex-1"></span>

                <span
                  class="border-primary/70 relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 bg-white"
                >
                  <span class="bg-primary flex size-4.5 items-center justify-center rounded-full">
                    <span class="size-1.5 rounded-full bg-white"></span>
                  </span>
                </span>

                <span class="from-primary to-menu-surface w-0.5 flex-1 bg-linear-to-b from-40% to-40%"></span>
              </div>

              <div class="min-w-0 flex-1 py-2.5">
                <div class="bg-menu-surface flex flex-col gap-0.5 rounded-2xl px-3 py-2.5 text-xs sm:px-4 sm:py-3">
                  <div class="text-primary flex items-baseline justify-between gap-2">
                    <h3 class="text-sm font-bold">Bếp đã tiếp nhận</h3>
                    <time datetime="19:37" class="shrink-0 font-semibold tabular-nums">19:37</time>
                  </div>

                  <p class="text-text-primary leading-relaxed">Bếp trưởng duyệt và phân chia trạm nướng & xào</p>
                </div>
              </div>
            </li>

            <li class="flex items-stretch gap-3">
              <div aria-hidden="true" class="flex w-8 shrink-0 flex-col items-center">
                <span class="bg-menu-surface h-2.5 w-0.5"></span>
                <span
                  class="bg-menu-surface relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full sm:size-7"
                >
                  <span class="bg-text-primary/50 size-2.5 rounded-full"></span>
                </span>
                <span class="bg-menu-surface w-0.5 flex-1"></span>
              </div>

              <div class="text-text-primary/80 flex min-w-0 flex-1 flex-col gap-0.5 pt-2.5 pb-4 text-xs">
                <div class="flex items-baseline justify-between gap-2">
                  <h3 class="text-text-primary text-sm font-bold">Đang chế biến</h3>
                  <span class="shrink-0 tabular-nums">15–20 phút</span>
                </div>
                <p class="leading-relaxed">Thịt bò đang nướng trên than hoa sôi</p>
              </div>
            </li>

            <li class="flex items-stretch gap-3">
              <div aria-hidden="true" class="flex w-8 shrink-0 flex-col items-center">
                <span class="bg-menu-surface h-2.5 w-0.5"></span>
                <span
                  class="bg-menu-surface relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full sm:size-7"
                >
                  <span class="bg-text-primary/50 size-2.5 rounded-full"></span>
                </span>
              </div>

              <div class="text-text-primary/80 flex min-w-0 flex-1 flex-col gap-0.5 pt-2.5">
                <h3 class="text-sm font-bold">Sẵn sàng phục vụ</h3>
                <p class="text-xs leading-relaxed">Nhân viên phục vụ món ăn nóng hổi tại Bàn 20</p>
              </div>
            </li>
          </ol>
        </section>

        <section aria-labelledby="order-items-heading">
          <h2 id="order-items-heading" class="text-text-secondary text-lg font-bold">
            Món ăn trong đơn (<span data-item-count>4</span>)
          </h2>

          <ul data-order-items-list class="mt-3 flex flex-col gap-3">
            <li class="border-menu-surface/80 rounded-2xl border bg-white p-3 shadow-xs sm:p-3.5">
              <article class="flex items-center gap-3 sm:gap-3.5">
                <div class="bg-menu-surface size-18 shrink-0 overflow-hidden rounded-xl sm:size-20 md:size-22">
                  <img
                    src="/images/tra-dao-cam-sa.jpg"
                    alt="Trà Đào Cam Sả Tươi"
                    loading="lazy"
                    decoding="async"
                    class="size-full object-cover"
                  />
                </div>

                <div class="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div class="text-text-secondary flex items-baseline justify-between gap-2 text-sm font-bold">
                    <h3 class="min-w-0 flex-1 truncate">Trà Đào Cam Sả Tươi</h3>
                    <p class="shrink-0 tabular-nums">55.000đ</p>
                  </div>

                  <p class="text-text-primary truncate text-xs">Ít ngọt • Thêm đá viên</p>

                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-text-primary text-xs tabular-nums">Số lượng: 02</span>
                    <span
                      class="text-2xs text-positive inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-200 px-2.5 py-0.5 font-bold"
                    >
                      <svg class="size-3.5 shrink-0" viewBox="0 0 13 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M3.29583 7.01458L0 3.71875L0.83125 2.90208L3.31042 5.38125V5.38125L4.12708 6.19792L3.29583 7.01458V7.01458M6.59167 7.01458L3.29583 3.71875L4.1125 2.8875L6.59167 5.36667L11.9583 0L12.775 0.83125L6.59167 7.01458V7.01458M6.59167 3.71875L5.76042 2.90208L8.64792 0.0145833L9.47917 0.83125L6.59167 3.71875V3.71875"
                          fill="currentColor"
                        />
                      </svg>

                      Đã mang ra
                    </span>
                  </div>
                </div>
              </article>
            </li>

            <li class="border-menu-surface/80 rounded-2xl border bg-white p-3 shadow-xs sm:p-3.5">
              <article class="flex items-center gap-3 sm:gap-3.5">
                <div class="bg-menu-surface size-18 shrink-0 overflow-hidden rounded-xl sm:size-20 md:size-22">
                  <img
                    src="/images/tra-dao-cam-sa.jpg"
                    alt="Trà Đào Cam Sả Tươi"
                    loading="lazy"
                    decoding="async"
                    class="size-full object-cover"
                  />
                </div>

                <div class="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div class="text-text-secondary flex items-baseline justify-between gap-2 text-sm font-bold">
                    <h3 class="min-w-0 flex-1 truncate">Trà Đào Cam Sả Tươi</h3>
                    <p class="shrink-0 tabular-nums">55.000đ</p>
                  </div>

                  <p class="text-text-primary truncate text-xs">Ít ngọt • Thêm đá viên</p>

                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-text-primary text-xs tabular-nums">Số lượng: 02</span>
                    <span
                      class="text-2xs text-text-secondary bg-menu-badge inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 font-bold"
                    >
                      <svg class="size-3.5 shrink-0" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M1.41458 4.08333C1.55069 3.73333 1.57257 3.42222 1.48021 3.15C1.38785 2.87778 1.22986 2.60556 1.00625 2.33333C0.685417 1.94444 0.473958 1.57743 0.371875 1.23229C0.269792 0.887153 0.252778 0.476389 0.320833 0H1.45833C1.38056 0.369444 1.3684 0.670833 1.42188 0.904167C1.47535 1.1375 1.61389 1.39028 1.8375 1.6625C2.20694 2.10972 2.44271 2.5059 2.54479 2.85104C2.64688 3.19618 2.64931 3.60694 2.55208 4.08333H1.41458V4.08333M3.74792 4.08333C3.88403 3.73333 3.90833 3.42222 3.82083 3.15C3.73333 2.87778 3.57778 2.60556 3.35417 2.33333C3.03333 1.94444 2.81944 1.57743 2.7125 1.23229C2.60556 0.887153 2.58611 0.476389 2.65417 0H3.79167C3.71389 0.369444 3.70174 0.670833 3.75521 0.904167C3.80868 1.1375 3.94722 1.39028 4.17083 1.6625C4.54028 2.10972 4.77604 2.5059 4.87813 2.85104C4.98021 3.19618 4.98264 3.60694 4.88542 4.08333H3.74792V4.08333M6.08125 4.08333C6.21736 3.73333 6.24167 3.42222 6.15417 3.15C6.06667 2.87778 5.91111 2.60556 5.6875 2.33333C5.36667 1.94444 5.15278 1.57743 5.04583 1.23229C4.93889 0.887153 4.91944 0.476389 4.9875 0H6.125C6.04722 0.369444 6.03507 0.670833 6.08854 0.904167C6.14201 1.1375 6.28056 1.39028 6.50417 1.6625C6.87361 2.10972 7.10938 2.5059 7.21146 2.85104C7.31354 3.19618 7.31597 3.60694 7.21875 4.08333H6.08125V4.08333M1.75 9.91667C1.26389 9.91667 0.850694 9.74653 0.510417 9.40625C0.170139 9.06597 0 8.65278 0 8.16667V5.25H8.18125C8.22986 4.91944 8.36111 4.63021 8.575 4.38229C8.78889 4.13438 9.05139 3.95694 9.3625 3.85L12.0604 2.94583L12.425 4.05417L9.72708 4.95833C9.61042 4.99722 9.51562 5.06771 9.44271 5.16979C9.36979 5.27187 9.33333 5.38611 9.33333 5.5125V8.16667C9.33333 8.65278 9.16319 9.06597 8.82292 9.40625C8.48264 9.74653 8.06944 9.91667 7.58333 9.91667H1.75V9.91667M1.75 8.75H7.58333C7.74861 8.75 7.88715 8.6941 7.99896 8.58229C8.11076 8.47049 8.16667 8.33194 8.16667 8.16667V6.41667H1.16667V8.16667C1.16667 8.33194 1.22257 8.47049 1.33438 8.58229C1.44618 8.6941 1.58472 8.75 1.75 8.75V8.75M4.66667 7.58333V7.58333V7.58333V7.58333V7.58333V7.58333V7.58333V7.58333V7.58333V7.58333"
                          fill="currentColor"
                        />
                      </svg>

                      Đang chế biến
                    </span>
                  </div>
                </div>
              </article>
            </li>

            <li class="border-menu-surface/80 rounded-2xl border bg-white p-3 shadow-xs sm:p-3.5">
              <article class="flex items-center gap-3 sm:gap-3.5">
                <div class="bg-menu-surface size-18 shrink-0 overflow-hidden rounded-xl sm:size-20 md:size-22">
                  <img
                    src="/images/tra-dao-cam-sa.jpg"
                    alt="Trà Đào Cam Sả Tươi"
                    loading="lazy"
                    decoding="async"
                    class="size-full object-cover"
                  />
                </div>

                <div class="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div class="text-text-secondary flex items-baseline justify-between gap-2 text-sm font-bold">
                    <h3 class="min-w-0 flex-1 truncate">Trà Đào Cam Sả Tươi</h3>
                    <p class="shrink-0 tabular-nums">55.000đ</p>
                  </div>

                  <p class="text-text-primary truncate text-xs">Ít ngọt • Thêm đá viên</p>

                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-text-primary text-xs tabular-nums">Số lượng: 02</span>
                    <span
                      class="text-2xs text-text-primary bg-menu-surface inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 font-bold"
                    >
                      <svg class="size-3.5 shrink-0" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M7.007 8.16667C7.49311 8.16667 7.90631 8.33681 8.24658 8.67708C8.58686 9.01736 8.757 9.43056 8.757 9.91667C8.757 10.4028 8.58686 10.816 8.24658 11.1562C7.90631 11.4965 7.49311 11.6667 7.007 11.6667C6.63756 11.6667 6.30457 11.5597 6.00804 11.3458C5.71151 11.1319 5.50006 10.85 5.37367 10.5H1.6695L1.08617 11.4042C0.998667 11.5403 0.874708 11.6253 0.714292 11.6594C0.553875 11.6934 0.405611 11.6667 0.2695 11.5792C0.133389 11.4917 0.0483194 11.3677 0.0142917 11.2073C-0.0197361 11.0469 0.007 10.8986 0.0945 10.7625L2.39867 7.23333C1.69867 6.9125 1.12506 6.4191 0.677833 5.75313C0.230611 5.08715 0.007 4.33611 0.007 3.5H8.17367C8.17367 4.33611 7.95006 5.08715 7.50283 5.75313C7.05561 6.4191 6.482 6.9125 5.782 7.23333L6.11742 7.75833C5.91325 7.85556 5.74554 7.95278 5.61429 8.05C5.48304 8.14722 5.33964 8.28333 5.18408 8.45833L4.60075 7.55417C4.52297 7.57361 4.44033 7.58333 4.35283 7.58333C4.26533 7.58333 4.17783 7.58333 4.09033 7.58333C4.00283 7.58333 3.91533 7.58333 3.82783 7.58333C3.74033 7.58333 3.65769 7.57361 3.57992 7.55417L2.42783 9.33333H5.37367C5.50006 8.98333 5.71151 8.70139 6.00804 8.4875C6.30457 8.27361 6.63756 8.16667 7.007 8.16667V8.16667M7.007 10.5C7.17228 10.5 7.31082 10.4441 7.42263 10.3323C7.53443 10.2205 7.59033 10.0819 7.59033 9.91667C7.59033 9.75139 7.53443 9.61285 7.42263 9.50104C7.31082 9.38924 7.17228 9.33333 7.007 9.33333C6.84172 9.33333 6.70318 9.38924 6.59137 9.50104C6.47957 9.61285 6.42367 9.75139 6.42367 9.91667C6.42367 10.0819 6.47957 10.2205 6.59137 10.3323C6.70318 10.4441 6.84172 10.5 7.007 10.5V10.5M4.09033 6.41667C4.67367 6.41667 5.20596 6.25625 5.68721 5.93542C6.16846 5.61458 6.53061 5.19167 6.77367 4.66667H1.407C1.65978 5.19167 2.02436 5.61458 2.50075 5.93542C2.97714 6.25625 3.507 6.41667 4.09033 6.41667V6.41667M2.57367 2.91667C2.62228 2.63472 2.61499 2.39653 2.55179 2.20208C2.4886 2.00764 2.35492 1.78403 2.15075 1.53125C1.95631 1.27847 1.82749 1.03785 1.76429 0.809375C1.7011 0.580903 1.69381 0.311111 1.74242 0H2.32575C2.27714 0.281944 2.28443 0.517708 2.34763 0.707292C2.41082 0.896875 2.5445 1.11806 2.74867 1.37083C2.95283 1.62361 3.08408 1.86424 3.14242 2.09271C3.20075 2.32118 3.20561 2.59583 3.157 2.91667H2.57367V2.91667M4.032 2.91667C4.08061 2.63472 4.07575 2.39653 4.01742 2.20208C3.95908 2.00764 3.82783 1.78403 3.62367 1.53125C3.4195 1.28819 3.28582 1.05243 3.22263 0.823958C3.15943 0.595486 3.15214 0.320833 3.20075 0H3.78408C3.73547 0.281944 3.74276 0.517708 3.80596 0.707292C3.86915 0.896875 4.00283 1.11806 4.207 1.37083C4.40144 1.61389 4.53026 1.84965 4.59346 2.07812C4.65665 2.3066 4.66394 2.58611 4.61533 2.91667H4.032V2.91667M5.49033 2.91667C5.53894 2.63472 5.53408 2.39653 5.47575 2.20208C5.41742 2.00764 5.28617 1.78403 5.082 1.53125C4.87783 1.28819 4.74415 1.05243 4.68096 0.823958C4.61776 0.595486 4.61047 0.320833 4.65908 0H5.24242C5.19381 0.281944 5.2011 0.517708 5.26429 0.707292C5.32749 0.896875 5.46117 1.11806 5.66533 1.37083C5.85978 1.61389 5.9886 1.84965 6.05179 2.07812C6.11499 2.3066 6.12228 2.58611 6.07367 2.91667H5.49033V2.91667M4.09033 6.41667V6.41667V6.41667V6.41667V6.41667V6.41667V6.41667"
                          fill="currentColor"
                        />
                      </svg>

                      Đang chuẩn bị
                    </span>
                  </div>
                </div>
              </article>
            </li>
          </ul>
        </section>

        <section aria-labelledby="quick-requests-heading" class="flex flex-col gap-3">
          <h2 id="quick-requests-heading" class="text-text-secondary text-lg font-bold">Yêu cầu nhanh tại bàn</h2>

          <div class="grid grid-cols-3 gap-2.5 sm:gap-3">
            <button
              data-action="quick-request"
              data-request-type="ice"
              class="border-menu-surface/60 bg-menu-surface/60 text-text-secondary flex cursor-pointer touch-manipulation flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-4 transition active:scale-[0.97] sm:px-3 sm:py-5"
            >
              <svg
                class="text-primary pointer-events-none size-6 shrink-0"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9 20V15.85L5.75 19.05L4.35 17.65L9 13V11H7L2.35 15.65L0.95 14.25L4.15 11H0V9H4.15L0.95 5.75L2.35 4.35L7 9H9V7L4.35 2.35L5.75 0.95L9 4.15V0H11V4.15L14.25 0.95L15.65 2.35L11 7V9H13L17.65 4.35L19.05 5.75L15.85 9H20V11H15.85L19.05 14.25L17.65 15.65L13 11H11V13L15.65 17.65L14.25 19.05L11 15.85V20H9V20"
                  fill="currentColor"
                />
              </svg>

              <span class="text-center text-xs leading-tight font-semibold"> Xin thêm đá </span>
            </button>

            <button
              data-action="quick-request"
              data-request-type="wet-towel"
              class="border-menu-surface/60 bg-menu-surface/60 text-text-secondary flex cursor-pointer touch-manipulation flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-4 transition active:scale-[0.97] sm:px-3 sm:py-5"
            >
              <svg
                class="text-primary pointer-events-none size-6 shrink-0"
                viewBox="0 0 18 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 20V14H2.4C1.73333 14 1.16667 13.7667 0.7 13.3C0.233333 12.8333 0 12.2667 0 11.6C0 11.1167 0.133333 10.6708 0.4 10.2625C0.666667 9.85417 1.01667 9.55 1.45 9.35L8 6.45V5.8C7.4 5.58333 6.91667 5.22083 6.55 4.7125C6.18333 4.20417 6 3.63333 6 3C6 2.16667 6.29167 1.45833 6.875 0.875C7.45833 0.291667 8.16667 0 9 0C9.83333 0 10.5417 0.291667 11.125 0.875C11.7083 1.45833 12 2.16667 12 3H10C10 2.71667 9.90417 2.47917 9.7125 2.2875C9.52083 2.09583 9.28333 2 9 2C8.71667 2 8.47917 2.09583 8.2875 2.2875C8.09583 2.47917 8 2.71667 8 3C8 3.28333 8.09583 3.52083 8.2875 3.7125C8.47917 3.90417 8.71667 4 9 4C9.28333 4 9.52083 4.09583 9.7125 4.2875C9.90417 4.47917 10 4.71667 10 5V6.45L16.55 9.35C16.9833 9.55 17.3333 9.85417 17.6 10.2625C17.8667 10.6708 18 11.1167 18 11.6C18 12.2667 17.7667 12.8333 17.3 13.3C16.8333 13.7667 16.2667 14 15.6 14H14V20H4V20M2.4 12H4V11H14V12H15.6C15.7167 12 15.8125 11.9583 15.8875 11.875C15.9625 11.7917 16 11.6833 16 11.55C16 11.4667 15.9792 11.3958 15.9375 11.3375C15.8958 11.2792 15.8333 11.2333 15.75 11.2L9 8.2L2.25 11.2C2.16667 11.2333 2.10417 11.2792 2.0625 11.3375C2.02083 11.3958 2 11.4667 2 11.55C2 11.6833 2.0375 11.7917 2.1125 11.875C2.1875 11.9583 2.28333 12 2.4 12V12M6 18H12V13H6V18V18M6 13V13H12V13H6V13"
                  fill="currentColor"
                />
              </svg>

              <span class="text-center text-xs leading-tight font-semibold"> Khăn ướt </span>
            </button>

            <button
              data-action="quick-request"
              data-request-type="wet-towel"
              class="border-menu-surface/60 bg-menu-surface/60 text-text-secondary flex cursor-pointer touch-manipulation flex-col items-center justify-center gap-2 rounded-2xl border px-2 py-4 transition active:scale-[0.97] sm:px-3 sm:py-5"
            >
              <svg
                class="text-primary pointer-events-none size-6 shrink-0"
                viewBox="0 0 20 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.31288 5H17.6629L16.8129 2H3.18788L2.31288 5V5M9.98788 3.5V3.5V3.5V3.5V3.5V3.5M14.7879 7H5.21288L4.93788 9H15.0379L14.7879 7V7M1.98788 16L3.21288 7H0.987879C0.654545 7 0.392045 6.86667 0.200379 6.6C0.00871213 6.33333 -0.0454545 6.04167 0.0378788 5.725L1.46288 0.725C1.52955 0.508333 1.64621 0.333333 1.81288 0.2C1.97955 0.0666667 2.17955 0 2.41288 0H17.5629C17.7962 0 17.9962 0.0666667 18.1629 0.2C18.3295 0.333333 18.4462 0.508333 18.5129 0.725L19.9379 5.725C20.0212 6.04167 19.967 6.33333 19.7754 6.6C19.5837 6.86667 19.3212 7 18.9879 7H16.7879L17.9879 16H15.9879L15.3129 11H4.66288L3.98788 16H1.98788V16"
                  fill="currentColor"
                />
              </svg>

              <span class="text-center text-xs leading-tight font-semibold"> Dọn bàn bớt </span>
            </button>
          </div>
        </section>

        <div class="flex flex-col gap-2.5 pt-1 sm:gap-3">
          <a
            href="${ROUTES.MENU}"
            data-navigo
            class="bg-primary flex w-full touch-manipulation items-center justify-between gap-3 rounded-2xl px-5 py-3.5 text-sm font-bold text-white shadow-sm transition active:scale-[0.99]"
          >
            <span class="flex items-center gap-2.5">
              <svg
                class="pointer-events-none size-5 shrink-0"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.16667 15L0 13.8333L8.54167 5.29167C8.29167 4.70833 8.25694 4.04861 8.4375 3.3125C8.61806 2.57639 9.01389 1.91667 9.625 1.33333C10.3611 0.597222 11.1806 0.166667 12.0833 0.0416667C12.9861 -0.0833333 13.7222 0.138889 14.2917 0.708333C14.8611 1.27778 15.0833 2.01389 14.9583 2.91667C14.8333 3.81944 14.4028 4.63889 13.6667 5.375C13.0833 5.98611 12.4236 6.38194 11.6875 6.5625C10.9514 6.74306 10.2917 6.70833 9.70833 6.45833L8.66667 7.5L15 13.8333L13.8333 15L7.5 8.70833L1.16667 15V15M3.625 7.875L1.125 5.375C0.375 4.625 0 3.72917 0 2.6875C0 1.64583 0.375 0.75 1.125 0L6.29167 5.20833L3.625 7.875V7.875"
                  fill="currentColor"
                />
              </svg>

              <span>Gọi thêm món khác</span>
            </span>

            <svg
              class="pointer-events-none size-5 shrink-0"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.1458 7.5H0V5.83333H10.1458L5.47917 1.16667L6.66667 0L13.3333 6.66667L6.66667 13.3333L5.47917 12.1667L10.1458 7.5V7.5"
                fill="currentColor"
              />
            </svg>
          </a>

          <a
            href="#!"
            data-navigo
            class="bg-menu-surface text-text-secondary flex w-full touch-manipulation items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition active:scale-[0.99] sm:px-5"
          >
            <span class="flex min-w-0 flex-1 items-center gap-2.5">
              <svg
                class="text-primary pointer-events-none size-5 shrink-0"
                viewBox="0 0 15 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M2.5 16.6667C1.80556 16.6667 1.21528 16.4236 0.729167 15.9375C0.243056 15.4514 0 14.8611 0 14.1667V11.6667H2.5V0L3.75 1.25L5 0L6.25 1.25L7.5 0L8.75 1.25L10 0L11.25 1.25L12.5 0L13.75 1.25L15 0V14.1667C15 14.8611 14.7569 15.4514 14.2708 15.9375C13.7847 16.4236 13.1944 16.6667 12.5 16.6667H2.5V16.6667M12.5 15C12.7361 15 12.934 14.9201 13.0938 14.7604C13.2535 14.6007 13.3333 14.4028 13.3333 14.1667V2.5H4.16667V11.6667H11.6667V14.1667C11.6667 14.4028 11.7465 14.6007 11.9062 14.7604C12.066 14.9201 12.2639 15 12.5 15V15M5 5.83333V4.16667H10V5.83333H5V5.83333M5 8.33333V6.66667H10V8.33333H5V8.33333M11.6667 5.83333C11.4306 5.83333 11.2326 5.75347 11.0729 5.59375C10.9132 5.43403 10.8333 5.23611 10.8333 5C10.8333 4.76389 10.9132 4.56597 11.0729 4.40625C11.2326 4.24653 11.4306 4.16667 11.6667 4.16667C11.9028 4.16667 12.1007 4.24653 12.2604 4.40625C12.4201 4.56597 12.5 4.76389 12.5 5C12.5 5.23611 12.4201 5.43403 12.2604 5.59375C12.1007 5.75347 11.9028 5.83333 11.6667 5.83333V5.83333M11.6667 8.33333C11.4306 8.33333 11.2326 8.25347 11.0729 8.09375C10.9132 7.93403 10.8333 7.73611 10.8333 7.5C10.8333 7.26389 10.9132 7.06597 11.0729 6.90625C11.2326 6.74653 11.4306 6.66667 11.6667 6.66667C11.9028 6.66667 12.1007 6.74653 12.2604 6.90625C12.4201 7.06597 12.5 7.26389 12.5 7.5C12.5 7.73611 12.4201 7.93403 12.2604 8.09375C12.1007 8.25347 11.9028 8.33333 11.6667 8.33333V8.33333M2.5 15H10V13.3333H1.66667V14.1667C1.66667 14.4028 1.74653 14.6007 1.90625 14.7604C2.06597 14.9201 2.26389 15 2.5 15V15M1.66667 15C1.66667 15 1.66667 14.9201 1.66667 14.7604C1.66667 14.6007 1.66667 14.4028 1.66667 14.1667V13.3333V13.3333V15V15V15"
                  fill="currentColor"
                />
              </svg>

              <span class="text-sm leading-snug font-semibold"> Xem tạm tính & thanh toán </span>
            </span>

            <span data-bill-total class="text-primary shrink-0 text-lg font-bold tabular-nums"> 615.000đ </span>
          </a>
        </div>
  `;
}
