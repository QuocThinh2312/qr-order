import { mountCustomerLayout } from '@/layouts/customer.layout';
import { updateActiveBottomNav } from '@/components/customer/bottom-nav';

export function mountCartPage(root: HTMLElement): void {
  const mainEl = mountCustomerLayout(root);
  updateActiveBottomNav(root, '/cart');

  mainEl.innerHTML = `
    <div class="flex flex-col gap-4 sm:gap-6">
        <header
          aria-label="Thông tin bàn đặt món"
          class="border-menu-surface bg-menu-surface/60 flex flex-col gap-1.5 rounded-xl border p-4 shadow-xs"
        >
          <div class="flex items-center gap-2">
            <span aria-hidden="true" class="bg-positive size-2.5 shrink-0 rounded-full"></span>
            <h1 class="text-primary text-lg font-bold sm:text-lg">Bàn 20 • Khu vực 1</h1>
          </div>

          <p class="text-text-primary flex items-center gap-1.5 text-xs">
            <svg class="text-positive size-3" viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M1.33333 12L0 10.6667H13.3333L12 12H1.33333V12M0.666667 10C0.733333 9.8 0.822222 9.61111 0.933333 9.43333C1.04444 9.25556 1.17778 9.08889 1.33333 8.93333V4H0.666667V3H1.33333V2.5H0.666667V1.5H1.33333V1H0.666667V0H5.33333C5.7 0 6.01389 0.130556 6.275 0.391667C6.53611 0.652778 6.66667 0.966667 6.66667 1.33333V1.5H12.6667V2.5H6.66667V2.66667C6.66667 3.03333 6.53611 3.34722 6.275 3.60833C6.01389 3.86944 5.7 4 5.33333 4H4V8.06667C4.15556 8.08889 4.31111 8.12222 4.46667 8.16667C4.62222 8.21111 4.76667 8.27778 4.9 8.36667C5.18889 7.64444 5.65 7.06944 6.28333 6.64167C6.91667 6.21389 7.61667 6 8.38333 6C9.38333 6 10.2361 6.34167 10.9417 7.025C11.6472 7.70833 12 8.54445 12 9.53333V10H0.666667V10M6.23333 8.66667H10.4333C10.2444 8.26667 9.96667 7.94444 9.6 7.7C9.23333 7.45556 8.82778 7.33333 8.38333 7.33333C7.91667 7.33333 7.48889 7.45 7.1 7.68333C6.71111 7.91667 6.42222 8.24444 6.23333 8.66667V8.66667M4 1.5H5.33333V1V1V1H4V1.5V1.5M4 3H5.33333V3V3V2.5H4V3V3M2.33333 1.5H3V1H2.33333V1.5V1.5M2.33333 3H3V2.5H2.33333V3V3M2.33333 8.23333C2.44444 8.17778 2.55278 8.13611 2.65833 8.10833C2.76389 8.08056 2.87778 8.05556 3 8.03333V4H2.33333V8.23333V8.23333M8.33333 8.66667V8.66667V8.66667V8.66667V8.66667V8.66667V8.66667"
                fill="currentColor"
              />
            </svg>

            <span>Gọi món tại bàn • Phục vụ liên tục</span>
          </p>
        </header>

        <section aria-labelledby="selected-dishes-heading" class="flex flex-col gap-4 sm:gap-6">
          <div class="flex items-center gap-2">
            <h2 id="selected-dishes-heading" class="text-text-secondary text-lg font-bold">Món đã chọn</h2>

            <span
              data-cart-total-count
              class="bg-primary text-2xs inline-flex size-6 items-center justify-center rounded-full font-semibold text-white tabular-nums"
              >3</span
            >
          </div>

          <ul data-cart-list class="flex flex-col gap-4 sm:gap-6">
            <li>
              <article
                data-cart-item-id=""
                class="border-menu-surface flex flex-col gap-3.5 rounded-2xl border bg-white p-3.5 shadow-2xs sm:p-4"
              >
                <div class="flex items-start gap-3.5">
                  <img
                    src="https://images.unsplash.com/photo-1544025162-d76694265947?w=200&q=80"
                    alt="Bò Fuji Nướng Đá Sốt Tiêu Đen"
                    width="80"
                    height="80"
                    loading="lazy"
                    class="size-20 shrink-0 rounded-2xl object-cover sm:size-24"
                  />

                  <div class="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div class="flex items-start justify-between gap-2">
                      <h3 class="text-text-secondary text-lg leading-snug font-bold">Bò Fuji Nướng Đá Sốt Tiêu Đen</h3>

                      <button
                        data-action="remove-item"
                        aria-label="Xóa Bò Fuji Nướng Đá Sốt Tiêu Đen khỏi giỏ"
                        class="text-text-primary -mt-0.5 -mr-1 shrink-0 touch-manipulation rounded-lg p-1.5 transition active:scale-90"
                      >
                        <svg class="size-5" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M2.5 15C2.04167 15 1.64931 14.8368 1.32292 14.5104C0.996528 14.184 0.833333 13.7917 0.833333 13.3333V2.5H0V0.833333H4.16667V0H9.16667V0.833333H13.3333V2.5H12.5V13.3333C12.5 13.7917 12.3368 14.184 12.0104 14.5104C11.684 14.8368 11.2917 15 10.8333 15H2.5V15M10.8333 2.5H2.5V13.3333V13.3333V13.3333H10.8333V13.3333V13.3333V2.5V2.5M4.16667 11.6667H5.83333V4.16667H4.16667V11.6667V11.6667M7.5 11.6667H9.16667V4.16667H7.5V11.6667V11.6667M2.5 2.5V2.5V13.3333V13.3333V13.3333V13.3333V13.3333V13.3333V2.5V2.5"
                            fill="currentColor"
                          />
                        </svg>
                      </button>
                    </div>

                    <p class="text-primary text-base font-bold tabular-nums">
                      285.000<span class="text-xs font-bold">đ</span>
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
                        maxlength="100"
                        value="Chín vừa medium rare, sốt riêng"
                        placeholder="Thêm ghi chú cho món này..."
                        aria-label="Ghi chú cho Bò Fuji Nướng Đá Sốt Tiêu Đen"
                        class="text-text-secondary placeholder:text-text-primary/60 min-w-0 flex-1 bg-transparent text-xs outline-none"
                      />
                    </label>
                  </div>
                </div>

                <div class="flex items-center justify-between gap-3">
                  <span class="text-text-primary text-xs font-bold tracking-wider uppercase"> Số lượng phần </span>

                  <div class="bg-menu-surface flex items-center gap-2.5 rounded-full p-1">
                    <button
                      data-action="decrease-qty"
                      aria-label="Giảm số lượng Bò Fuji Nướng Đá Sốt Tiêu Đen"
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

                    <span
                      data-item-qty
                      aria-live="polite"
                      class="text-text-secondary min-w-5 text-center text-lg font-bold tabular-nums select-none"
                      >1</span
                    >

                    <button
                      data-action="increase-qty"
                      aria-label="Tăng số lượng Bò Fuji Nướng Đá Sốt Tiêu Đen"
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
                </div>
              </article>
            </li>
          </ul>

          <a
            href="/menu"
            data-navigo
            class="bg-menu-surface/80 text-primary flex w-full touch-manipulation items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold transition active:scale-[0.95]"
          >
            <svg
              aria-hidden="true"
              class="pointer-events-none size-4"
              viewBox="0 0 17 17"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.5 12.5H9.16667V9.16667H12.5V7.5H9.16667V4.16667H7.5V7.5H4.16667V9.16667H7.5V12.5V12.5M8.33333 16.6667C7.18056 16.6667 6.09722 16.4479 5.08333 16.0104C4.06944 15.5729 3.1875 14.9792 2.4375 14.2292C1.6875 13.4792 1.09375 12.5972 0.65625 11.5833C0.21875 10.5694 0 9.48611 0 8.33333C0 7.18056 0.21875 6.09722 0.65625 5.08333C1.09375 4.06944 1.6875 3.1875 2.4375 2.4375C3.1875 1.6875 4.06944 1.09375 5.08333 0.65625C6.09722 0.21875 7.18056 0 8.33333 0C9.48611 0 10.5694 0.21875 11.5833 0.65625C12.5972 1.09375 13.4792 1.6875 14.2292 2.4375C14.9792 3.1875 15.5729 4.06944 16.0104 5.08333C16.4479 6.09722 16.6667 7.18056 16.6667 8.33333C16.6667 9.48611 16.4479 10.5694 16.0104 11.5833C15.5729 12.5972 14.9792 13.4792 14.2292 14.2292C13.4792 14.9792 12.5972 15.5729 11.5833 16.0104C10.5694 16.4479 9.48611 16.6667 8.33333 16.6667V16.6667M8.33333 15C10.1944 15 11.7708 14.3542 13.0625 13.0625C14.3542 11.7708 15 10.1944 15 8.33333C15 6.47222 14.3542 4.89583 13.0625 3.60417C11.7708 2.3125 10.1944 1.66667 8.33333 1.66667C6.47222 1.66667 4.89583 2.3125 3.60417 3.60417C2.3125 4.89583 1.66667 6.47222 1.66667 8.33333C1.66667 10.1944 2.3125 11.7708 3.60417 13.0625C4.89583 14.3542 6.47222 15 8.33333 15V15M8.33333 8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333V8.33333"
                fill="currentColor"
              />
            </svg>

            <span>Thêm món khác vào giỏ</span>
          </a>
        </section>

        <section
          aria-labelledby="kitchen-note-heading"
          class="border-menu-surface flex flex-col gap-2.5 rounded-xl border bg-white p-4 shadow-2xs sm:p-5"
        >
          <div class="flex items-center gap-2">
            <svg
              class="text-primary size-5 shrink-0"
              viewBox="0 0 20 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.22292 6.41667C2.43681 5.86667 2.47118 5.37778 2.32604 4.95C2.1809 4.52222 1.93264 4.09444 1.58125 3.66667C1.07708 3.05556 0.744792 2.47882 0.584375 1.93646C0.423958 1.3941 0.397222 0.748611 0.504167 0H2.29167C2.16944 0.580556 2.15035 1.05417 2.23438 1.42083C2.3184 1.7875 2.53611 2.18472 2.8875 2.6125C3.46806 3.31528 3.83854 3.93785 3.99896 4.48021C4.15938 5.02257 4.16319 5.66806 4.01042 6.41667H2.22292V6.41667M5.88958 6.41667C6.10347 5.86667 6.14167 5.37778 6.00417 4.95C5.86667 4.52222 5.62222 4.09444 5.27083 3.66667C4.76667 3.05556 4.43056 2.47882 4.2625 1.93646C4.09444 1.3941 4.06389 0.748611 4.17083 0H5.95833C5.83611 0.580556 5.81701 1.05417 5.90104 1.42083C5.98507 1.7875 6.20278 2.18472 6.55417 2.6125C7.13472 3.31528 7.50521 3.93785 7.66563 4.48021C7.82604 5.02257 7.82986 5.66806 7.67708 6.41667H5.88958V6.41667M9.55625 6.41667C9.77014 5.86667 9.80833 5.37778 9.67083 4.95C9.53333 4.52222 9.28889 4.09444 8.9375 3.66667C8.43333 3.05556 8.09722 2.47882 7.92917 1.93646C7.76111 1.3941 7.73056 0.748611 7.8375 0H9.625C9.50278 0.580556 9.48368 1.05417 9.56771 1.42083C9.65174 1.7875 9.86944 2.18472 10.2208 2.6125C10.8014 3.31528 11.1719 3.93785 11.3323 4.48021C11.4927 5.02257 11.4965 5.66806 11.3438 6.41667H9.55625V6.41667M2.75 15.5833C1.98611 15.5833 1.33681 15.316 0.802083 14.7812C0.267361 14.2465 0 13.5972 0 12.8333V8.25H12.8562C12.9326 7.73056 13.1389 7.27604 13.475 6.88646C13.8111 6.49688 14.2236 6.21806 14.7125 6.05L18.9521 4.62917L19.525 6.37083L15.2854 7.79167C15.1021 7.85278 14.9531 7.96354 14.8385 8.12396C14.724 8.28438 14.6667 8.46389 14.6667 8.6625V12.8333C14.6667 13.5972 14.3993 14.2465 13.8646 14.7812C13.3299 15.316 12.6806 15.5833 11.9167 15.5833H2.75V15.5833M2.75 13.75H11.9167C12.1764 13.75 12.3941 13.6622 12.5698 13.4865C12.7455 13.3108 12.8333 13.0931 12.8333 12.8333V10.0833H1.83333V12.8333C1.83333 13.0931 1.92118 13.3108 2.09687 13.4865C2.27257 13.6622 2.49028 13.75 2.75 13.75V13.75M7.33333 11.9167V11.9167V11.9167V11.9167V11.9167V11.9167V11.9167V11.9167V11.9167V11.9167"
                fill="currentColor"
              />
            </svg>

            <h2 id="kitchen-note-heading" class="text-text-secondary text-lg font-bold">Ghi chú gửi Bếp</h2>
          </div>

          <p class="text-text-primary text-xs">Yêu cầu dị ứng, khẩu vị đặc biệt hoặc thứ tự dọn món.</p>

          <div>
            <label for="kitchen-note" class="sr-only">Ghi chú riêng gửi Bếp trưởng</label>
            <textarea
              id="kitchen-note"
              name="kitchenNote"
              rows="3"
              maxlength="120"
              placeholder="Ví dụ: Không hành, ít cay, ưu tiên ra món cho trẻ nhỏ..."
              class="bg-menu-surface/50 text-text-secondary placeholder:text-text-primary/60 focus:border-primary focus:ring-primary/20 w-full resize-none rounded-xl border border-transparent p-3 text-sm leading-relaxed transition outline-none focus:bg-white focus:ring-2"
            ></textarea>
          </div>

          <div class="text-2xs flex items-center justify-between gap-2">
            <span class="text-positive flex items-center gap-1.5 font-semibold">
              <svg class="size-3.5 shrink-0" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M5.01667 8.51667L9.12917 4.40417L8.3125 3.5875L5.01667 6.88333L3.35417 5.22083L2.5375 6.0375L5.01667 8.51667V8.51667M5.83333 11.6667C5.02639 11.6667 4.26806 11.5135 3.55833 11.2073C2.84861 10.901 2.23125 10.4854 1.70625 9.96042C1.18125 9.43542 0.765625 8.81806 0.459375 8.10833C0.153125 7.39861 0 6.64028 0 5.83333C0 5.02639 0.153125 4.26806 0.459375 3.55833C0.765625 2.84861 1.18125 2.23125 1.70625 1.70625C2.23125 1.18125 2.84861 0.765625 3.55833 0.459375C4.26806 0.153125 5.02639 0 5.83333 0C6.64028 0 7.39861 0.153125 8.10833 0.459375C8.81806 0.765625 9.43542 1.18125 9.96042 1.70625C10.4854 2.23125 10.901 2.84861 11.2073 3.55833C11.5135 4.26806 11.6667 5.02639 11.6667 5.83333C11.6667 6.64028 11.5135 7.39861 11.2073 8.10833C10.901 8.81806 10.4854 9.43542 9.96042 9.96042C9.43542 10.4854 8.81806 10.901 8.10833 11.2073C7.39861 11.5135 6.64028 11.6667 5.83333 11.6667V11.6667M5.83333 10.5C7.13611 10.5 8.23958 10.0479 9.14375 9.14375C10.0479 8.23958 10.5 7.13611 10.5 5.83333C10.5 4.53056 10.0479 3.42708 9.14375 2.52292C8.23958 1.61875 7.13611 1.16667 5.83333 1.16667C4.53056 1.16667 3.42708 1.61875 2.52292 2.52292C1.61875 3.42708 1.16667 4.53056 1.16667 5.83333C1.16667 7.13611 1.61875 8.23958 2.52292 9.14375C3.42708 10.0479 4.53056 10.5 5.83333 10.5V10.5M5.83333 5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333V5.83333"
                  fill="currentColor"
                />
              </svg>

              <span>Bếp ưu tiên làm trước</span>
            </span>

            <span data-note-counter class="text-text-primary shrink-0 font-semibold tabular-nums">48/120 ký tự</span>
          </div>
        </section>
      </div>

      <div class="flex flex-col gap-4 sm:gap-6">
        <section
          aria-labelledby="payment-summary-heading"
          class="border-menu-surface flex flex-col gap-3.5 rounded-xl border bg-white p-4 shadow-2xs sm:p-5"
        >
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <svg
                aria-hidden="true"
                class="text-primary size-5 shrink-0"
                viewBox="0 0 15 17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0 16.6667V0L1.25 1.25L2.5 0L3.75 1.25L5 0L6.25 1.25L7.5 0L8.75 1.25L10 0L11.25 1.25L12.5 0L13.75 1.25L15 0V16.6667L13.75 15.4167L12.5 16.6667L11.25 15.4167L10 16.6667L8.75 15.4167L7.5 16.6667L6.25 15.4167L5 16.6667L3.75 15.4167L2.5 16.6667L1.25 15.4167L0 16.6667V16.6667M2.5 12.5H12.5V10.8333H2.5V12.5V12.5M2.5 9.16667H12.5V7.5H2.5V9.16667V9.16667M2.5 5.83333H12.5V4.16667H2.5V5.83333V5.83333M1.66667 14.25H13.3333V2.41667H1.66667V14.25V14.25M1.66667 2.41667V2.41667V14.25V14.25V2.41667V2.41667"
                  fill="currentColor"
                />
              </svg>

              <h2 id="payment-summary-heading" class="text-text-secondary text-lg font-bold">Thanh toán</h2>
            </div>

            <span class="text-2xs bg-positive/15 text-positive rounded-md px-2 py-0.5 font-bold"> Đã giảm giá </span>
          </div>

          <dl class="flex flex-col gap-2.5 text-sm">
            <div class="flex items-center justify-between gap-2">
              <dt class="text-text-primary">Tạm tính (<span data-summary-count>4</span> món)</dt>
              <dd data-summary-subtotal class="text-text-secondary font-bold tabular-nums">580.000đ</dd>
            </div>

            <div class="flex items-center justify-between gap-2">
              <dt class="text-text-primary flex items-center gap-1.5">
                <span>Phí dịch vụ</span>
                <span class="bg-menu-surface text-text-primary text-2xs rounded px-1.5 py-0.5 font-bold">5%</span>
              </dt>
              <dd data-summary-service-fee class="text-text-secondary font-semibold tabular-nums">29.000đ</dd>
            </div>

            <div class="flex items-center justify-between gap-2">
              <dt class="text-text-primary flex items-center gap-1.5">
                <span>Thuế GTGT</span>
                <span class="bg-menu-surface text-text-primary text-2xs rounded px-1.5 py-0.5 font-bold">VAT 8%</span>
              </dt>
              <dd data-summary-tax class="text-text-secondary font-semibold tabular-nums">48.720đ</dd>
            </div>
          </dl>

          <div
            class="border-positive/20 bg-positive/5 text-positive flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs"
          >
            <div class="flex min-w-0 items-center gap-1.5 font-semibold">
              <svg
                aria-hidden="true"
                class="size-4 shrink-0"
                viewBox="0 0 15 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5.4 9L7.5 7.425L9.5625 9L8.775 6.45L10.875 4.8H8.325L7.5 2.25L6.675 4.8H4.125L6.1875 6.45L5.4 9V9M1.5 12C1.0875 12 0.734375 11.8531 0.440625 11.5594C0.146875 11.2656 0 10.9125 0 10.5V7.96875C0 7.83125 0.04375 7.7125 0.13125 7.6125C0.21875 7.5125 0.33125 7.45 0.46875 7.425C0.76875 7.325 1.01562 7.14375 1.20938 6.88125C1.40313 6.61875 1.5 6.325 1.5 6C1.5 5.675 1.40313 5.38125 1.20938 5.11875C1.01562 4.85625 0.76875 4.675 0.46875 4.575C0.33125 4.55 0.21875 4.4875 0.13125 4.3875C0.04375 4.2875 0 4.16875 0 4.03125V1.5C0 1.0875 0.146875 0.734375 0.440625 0.440625C0.734375 0.146875 1.0875 0 1.5 0H13.5C13.9125 0 14.2656 0.146875 14.5594 0.440625C14.8531 0.734375 15 1.0875 15 1.5V4.03125C15 4.16875 14.9562 4.2875 14.8687 4.3875C14.7812 4.4875 14.6687 4.55 14.5312 4.575C14.2312 4.675 13.9844 4.85625 13.7906 5.11875C13.5969 5.38125 13.5 5.675 13.5 6C13.5 6.325 13.5969 6.61875 13.7906 6.88125C13.9844 7.14375 14.2312 7.325 14.5312 7.425C14.6687 7.45 14.7812 7.5125 14.8687 7.6125C14.9562 7.7125 15 7.83125 15 7.96875V10.5C15 10.9125 14.8531 11.2656 14.5594 11.5594C14.2656 11.8531 13.9125 12 13.5 12H1.5V12M1.5 10.5H13.5V10.5V10.5V8.5875C13.0375 8.3125 12.6719 7.94688 12.4031 7.49062C12.1344 7.03437 12 6.5375 12 6C12 5.4625 12.1344 4.96563 12.4031 4.50938C12.6719 4.05312 13.0375 3.6875 13.5 3.4125V1.5V1.5V1.5H1.5V1.5V1.5V3.4125C1.9625 3.6875 2.32812 4.05312 2.59687 4.50938C2.86562 4.96563 3 5.4625 3 6C3 6.5375 2.86562 7.03437 2.59687 7.49062C2.32812 7.94688 1.9625 8.3125 1.5 8.5875V10.5V10.5V10.5V10.5M7.5 6V6V6V6V6V6V6V6V6V6V6V6V6V6V6V6V6V6V6V6V6V6V6V6"
                  fill="currentColor"
                />
              </svg>

              <span class="truncate">Ưu đãi quét QR tại bàn (-10% khai vị)</span>
            </div>

            <span data-summary-discount class="shrink-0 font-bold tabular-nums">-20.000đ</span>
          </div>

          <div class="bg-menu-surface/60 flex items-center justify-between gap-3 rounded-xl p-3.5">
            <div class="flex flex-col gap-0.5">
              <p class="text-text-secondary text-xs font-extrabold tracking-wide uppercase">Tạm tính</p>
              <p class="text-text-primary text-2xs">Thanh toán khi dùng bữa xong</p>
            </div>

            <p data-summary-total class="text-primary text-xl font-extrabold tabular-nums">637.720đ</p>
          </div>
        </section>

        <footer class="flex flex-col gap-3">
          <button
            data-action="submit-order"
            class="bg-primary flex w-full touch-manipulation items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left text-white shadow-lg transition active:scale-[0.98]"
          >
            <div class="flex items-center gap-2">
              <svg
                aria-hidden="true"
                class="pointer-events-none size-6 shrink-0"
                viewBox="0 0 17 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.25 21.6667V11.7542C2.32917 11.5014 1.55729 10.9958 0.934375 10.2375C0.311458 9.47917 0 8.59444 0 7.58333V0H2.16667V7.58333H3.25V0H5.41667V7.58333H6.5V0H8.66667V7.58333C8.66667 8.59444 8.35521 9.47917 7.73229 10.2375C7.10938 10.9958 6.3375 11.5014 5.41667 11.7542V21.6667H3.25V21.6667M14.0833 21.6667V13H10.8333V5.41667C10.8333 3.91806 11.3615 2.64062 12.4177 1.58438C13.474 0.528125 14.7514 0 16.25 0V21.6667H14.0833V21.6667"
                  fill="currentColor"
                />
              </svg>

              <div class="flex flex-col gap-1">
                <span class="block text-lg leading-tight font-extrabold"> Gửi đơn </span>
                <span data-submit-meta class="block text-xs font-medium whitespace-nowrap text-white/85">
                  Bàn 20 • 3 món
                </span>
              </div>
            </div>

            <div class="flex shrink-0 items-center gap-1.5 text-xl font-extrabold tabular-nums">
              <span data-submit-total>637.720đ</span>

              <svg
                aria-hidden="true"
                class="pointer-events-none size-4"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.1604 8.25H0V6.41667H11.1604L6.02708 1.28333L7.33333 0L14.6667 7.33333L7.33333 14.6667L6.02708 13.3833L11.1604 8.25V8.25"
                  fill="currentColor"
                />
              </svg>
            </div>
          </button>

          <p class="text-text-primary flex items-center justify-center gap-1.5 text-center text-xs">
            <svg
              aria-hidden="true"
              class="text-positive size-4 shrink-0"
              viewBox="0 0 11 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.63333 9.03333L8.4 5.26667L7.45 4.31667L4.63333 7.13333L3.23333 5.73333L2.28333 6.68333L4.63333 9.03333V9.03333M5.33333 13.3333C3.78889 12.9444 2.51389 12.0583 1.50833 10.675C0.502778 9.29167 0 7.75556 0 6.06667V2L5.33333 0L10.6667 2V6.06667C10.6667 7.75556 10.1639 9.29167 9.15833 10.675C8.15278 12.0583 6.87778 12.9444 5.33333 13.3333V13.3333M5.33333 11.9333C6.48889 11.5667 7.44444 10.8333 8.2 9.73333C8.95555 8.63333 9.33333 7.41111 9.33333 6.06667V2.91667L5.33333 1.41667L1.33333 2.91667V6.06667C1.33333 7.41111 1.71111 8.63333 2.46667 9.73333C3.22222 10.8333 4.17778 11.5667 5.33333 11.9333V11.9333M5.33333 6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667V6.66667"
                fill="currentColor"
              />
            </svg>

            <span>Đơn sẽ được bếp chuẩn bị ngay lập tức</span>
          </p>
        </footer>
      </div>
  `;
}
