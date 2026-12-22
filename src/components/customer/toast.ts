type ToastVariant = 'error' | 'success';

interface ToastVariantConfig {
  role: 'alert' | 'status';
  ariaLive: 'assertive' | 'polite';
  borderClass: string;
  progressTrackClass: string;
  progressBarClass: string;
  iconMarkup: string;
}

const TOAST_ROOT_ID = 'toast-root';
const DEFAULT_DURATION_MS = 4000;
const TRANSITION_MS = 300;

const VARIANT_CONFIG: Record<ToastVariant, ToastVariantConfig> = {
  error: {
    role: 'alert',
    ariaLive: 'assertive',
    borderClass: 'border-rose-200/80',
    progressTrackClass: 'bg-rose-100/70',
    progressBarClass: 'bg-primary',
    iconMarkup: `
      <div
        aria-hidden="true"
        class="flex size-9 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-primary"
      >
        <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4" />
          <path d="M12 16h.01" />
        </svg>
      </div>
    `,
  },
  success: {
    role: 'status',
    ariaLive: 'polite',
    borderClass: 'border-emerald-200/80',
    progressTrackClass: 'bg-emerald-100/70',
    progressBarClass: 'bg-positive',
    iconMarkup: `
      <div
        aria-hidden="true"
        class="relative flex text-emerald-400 size-9 rounded-full shrink-0 items-center justify-center"
      >
        <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path pathLength="1" d="M20 6 9 17l-5-5" />
        </svg>
      </div>
    `,
  },
};

let hideTimer: number | null = null;
let removeTimer: number | null = null;

function clearTimers(): void {
  if (hideTimer !== null) {
    window.clearTimeout(hideTimer);
    hideTimer = null;
  }

  if (removeTimer !== null) {
    window.clearTimeout(removeTimer);
    removeTimer = null;
  }
}

function getToastRoot(): HTMLDivElement {
  const existing = document.querySelector<HTMLDivElement>(`#${TOAST_ROOT_ID}`);
  if (existing) {
    return existing;
  }

  const root = document.createElement('div');
  root.id = TOAST_ROOT_ID;
  root.className =
    'pointer-events-none fixed inset-x-0 top-[max(1rem,env(safe-area-inset-top))] z-50 flex flex-col items-center gap-2 px-4';
  document.body.append(root);

  return root;
}

function triggerSuccessHaptic(): void {
  if (!('vibrate' in navigator)) {
    return;
  }

  navigator.vibrate([18, 36, 18]);
}

export function showToast(toastVariant: ToastVariant, message: string, title: string): void {
  clearTimers();

  const config = VARIANT_CONFIG[toastVariant];
  const root = getToastRoot();
  root.replaceChildren();

  const toast = document.createElement('div');
  toast.setAttribute('role', config.role);
  toast.setAttribute('aria-live', config.ariaLive);
  toast.setAttribute('aria-atomic', 'true');
  toast.className = `pointer-events-auto relative flex w-full max-w-md -translate-y-3 scale-95 items-start gap-3 rounded-2xl border bg-white p-2.5 pb-4 opacity-0 shadow-lg shadow-stone-900/10 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${config.borderClass}`;

  toast.innerHTML = `
    ${config.iconMarkup}

    <div class="min-w-0 flex-1 pt-0.5 flex flex-col gap-0.5">
      <p data-toast-title class="text-text-secondary text-sm leading-snug font-bold"></p>
      <p data-toast-message class="text-text-primary text-xs leading-relaxed wrap-break-word font-medium"></p>
    </div>

    <button
      data-action="close-toast"
      aria-label="Đóng thông báo"
      class="text-text-secondary flex size-10 -mt-2 -mr-1 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full transition active:scale-90"
    >
      <svg aria-hidden="true" class="pointer-events-none size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </button>

    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 bottom-0 h-1 overflow-hidden rounded-b-2xl ${config.progressTrackClass}"
    >
      <div
        class="toast-progress h-full w-full origin-left ${config.progressBarClass}"
      ></div>
    </div>
  `;

  const titleEl = toast.querySelector<HTMLParagraphElement>('[data-toast-title]');
  const messageEl = toast.querySelector<HTMLParagraphElement>('[data-toast-message]');
  const closeBtn = toast.querySelector<HTMLButtonElement>('[data-action="close-toast"]');

  if (titleEl) {
    titleEl.textContent = title;
  }
  if (messageEl) {
    messageEl.textContent = message;
  }

  let isDismissed = false;

  const dismiss = (): void => {
    if (isDismissed) {
      return;
    }
    isDismissed = true;
    clearTimers();

    toast.classList.remove('translate-y-0', 'scale-100', 'opacity-100');
    toast.classList.add('-translate-y-2', 'scale-95', 'opacity-0');

    removeTimer = window.setTimeout(() => {
      toast.remove();
      removeTimer = null;
    }, TRANSITION_MS);
  };

  closeBtn?.addEventListener('click', dismiss);

  root.append(toast);

  if (toastVariant === 'success') {
    triggerSuccessHaptic();
  }

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.classList.remove('-translate-y-3', 'scale-95', 'opacity-0');
      toast.classList.add('translate-y-0', 'scale-100', 'opacity-100');
    });
  });

  hideTimer = window.setTimeout(dismiss, DEFAULT_DURATION_MS);
}
