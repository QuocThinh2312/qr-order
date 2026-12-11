const PLUS_ICON_SVG = `
  <svg class="pointer-events-none" width="15" height="15" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M5.5 7.33333H0V5.5H5.5V0H7.33333V5.5H12.8333V7.33333H7.33333V12.8333H5.5V7.33333V7.33333"
      fill="currentColor"
    />
  </svg>
`;

const CHECK_ICON_SVG = `
  <svg class="size-6 pointer-events-none" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M6.00016 10.7799L3.22016 7.9999L2.2735 8.9399L6.00016 12.6666L14.0002 4.66656L13.0602 3.72656L6.00016 10.7799Z"
      fill="currentColor"
    />
  </svg>
`;

const activeBtnTimers = new WeakMap<HTMLButtonElement, number>();
let activeToastTimer: number | null = null;

export function triggerAddToCartBtnFeedback(btn: HTMLButtonElement): void {
  const existingTimer = activeBtnTimers.get(btn);
  if (existingTimer !== undefined) {
    window.clearTimeout(existingTimer);
  } else {
    btn.classList.remove('bg-primary');
    btn.classList.add('bg-emerald-600');
    btn.innerHTML = CHECK_ICON_SVG;
  }

  btn.animate([{ transform: 'scale(0.88)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], {
    duration: 240,
    easing: 'ease-out',
  });

  const timerId = window.setTimeout(() => {
    btn.classList.remove('bg-emerald-600');
    btn.classList.add('bg-primary');
    btn.innerHTML = PLUS_ICON_SVG;
    activeBtnTimers.delete(btn);
  }, 650);

  activeBtnTimers.set(btn, timerId);
}

export function showCartToast(dishName: string): void {
  if (activeToastTimer !== null) {
    window.clearTimeout(activeToastTimer);
    activeToastTimer = null;
  }

  let toastWrapper = document.querySelector<HTMLElement>('[data-cart-toast]');
  const isNewToast = !toastWrapper;

  if (!toastWrapper) {
    toastWrapper = document.createElement('div');
    toastWrapper.setAttribute('data-cart-toast', '');
    toastWrapper.setAttribute('role', 'status');
    toastWrapper.setAttribute('aria-live', 'polite');
    toastWrapper.className = 'pointer-events-none fixed inset-x-0 top-4 z-50 mx-auto max-w-xl flex justify-center px-4';

    const pillEl = document.createElement('div');
    pillEl.className =
      'bg-text-secondary inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold max-w-full text-white shadow-lg';
    pillEl.innerHTML = `
      <span class="flex size-4 sm:size-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
        <svg class="size-2.5 sm:size-3.75" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M6.00016 10.7799L3.22016 7.9999L2.2735 8.9399L6.00016 12.6666L14.0002 4.66656L13.0602 3.72656L6.00016 10.7799Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span data-toast-message class="flex min-w-0 items-center gap-1 text-sm"></span>
    `;

    toastWrapper.append(pillEl);
    document.body.append(toastWrapper);
  }

  const messageEl = toastWrapper.querySelector<HTMLSpanElement>('[data-toast-message]');
  if (messageEl) {
    messageEl.innerHTML = `
      <span class="shrink-0">Đã thêm</span>
      <span class="min-w-0 truncate font-bold text-[#FDBA74]">${dishName}</span>
      <span class="shrink-0">vào giỏ</span>
    `;
  }

  if (isNewToast) {
    toastWrapper.animate(
      [
        { opacity: 0, transform: 'translateY(-16px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      {
        duration: 220,
        easing: 'ease-out',
        fill: 'forwards',
      },
    );
  } else {
    toastWrapper.animate([{ transform: 'scale(0.97)' }, { transform: 'scale(1.02)' }, { transform: 'scale(1)' }], {
      duration: 180,
      easing: 'ease-out',
    });
  }

  activeToastTimer = window.setTimeout(() => {
    const exitAnimation = toastWrapper.animate(
      [
        { opacity: 1, transform: 'translateY(0)' },
        { opacity: 0, transform: 'translateY(-12px)' },
      ],
      {
        duration: 200,
        easing: 'ease-in',
        fill: 'forwards',
      },
    );

    exitAnimation.onfinish = () => {
      toastWrapper.remove();
      activeToastTimer = null;
    };
  }, 1500);
}
