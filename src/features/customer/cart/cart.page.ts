import { mountCustomerLayout } from '@/layouts/customer.layout';
import { updateActiveBottomNav } from '@/components/customer/bottom-nav';
import {
  createCartItemsSection,
  createTableOrderInfo,
  createKitchenNote,
  createPaymentSummary,
  createSubmitOrder,
  updateCartTotalCount,
  updateSubmitOrder,
  updatePaymentSummary,
} from './cart.view';
import { cartStore } from '@/store/cart.store';
import { updateCartItem } from '@/components/customer/cart-item';
import { ROUTES } from '@/constants/routes.constants';
import type { CartSummary } from '@/types/cart.types';
import { BILLING_CONFIG } from '@/constants/billing.constants';

export function mountCartPage(root: HTMLElement): () => void {
  const mainEl = mountCustomerLayout(root);
  updateActiveBottomNav(root, ROUTES.CART);

  const cartDetails = cartStore.getSummary();
  const tableOrderInfo = createTableOrderInfo(20, 1);
  const cartItemsSection = createCartItemsSection(cartDetails);
  const kitchenNote = createKitchenNote(cartDetails.kitchenNote);
  const paymentSummary = createPaymentSummary(cartDetails);
  const submitOrder = createSubmitOrder(cartDetails, 20);
  mainEl.append(tableOrderInfo, cartItemsSection, kitchenNote, paymentSummary, submitOrder);

  const unsubscribe = cartStore.subscribe(syncCartUI);
  syncCartUI(cartStore.getSummary());

  function syncCartUI(cartSummary: CartSummary): void {
    const { cartTotalItems, grandTotal } = cartSummary;

    const cartTotalCountEl = cartItemsSection.querySelector<HTMLSpanElement>('[data-cart-total-count]');
    if (cartTotalCountEl) {
      updateCartTotalCount(cartTotalCountEl, cartTotalItems);
    }

    const submitOrderBtn = mainEl.querySelector<HTMLButtonElement>('[data-action="submit-order"]');
    if (submitOrderBtn) {
      updateSubmitOrder(submitOrderBtn, grandTotal, cartTotalItems);
    }

    const paymentSummaryEl = mainEl.querySelector<HTMLElement>('[data-payment-summary]');
    if (paymentSummaryEl) {
      updatePaymentSummary(paymentSummaryEl, cartSummary);
    }

    const itemsMap = new Map(cartSummary.items.map((item) => [item.menuItemId, item]));
    const cartItemEls = cartItemsSection.querySelectorAll<HTMLElement>('[data-cart-item-id]');
    cartItemEls.forEach((cartItemEl) => {
      const { cartItemId } = cartItemEl.dataset;
      if (!cartItemId) {
        return;
      }

      const item = itemsMap.get(cartItemId);
      if (!item) {
        updateCartItem(cartItemEl, 0, 0);
        return;
      }

      if (!item.unitPrice) {
        return;
      }

      updateCartItem(cartItemEl, item.quantity, item.quantity * item.unitPrice);
    });
  }

  cartItemsSection.addEventListener('click', handleCartItemActionsClick);
  cartItemsSection.addEventListener('input', handleItemNoteInput);

  const noteEl = mainEl.querySelector<HTMLElement>('#kitchen-note');
  if (noteEl) {
    noteEl.addEventListener('input', handleKitchenNoteInput);
  }

  function handleKitchenNoteInput(e: Event): void {
    const target = e.target;
    if (!(target instanceof HTMLTextAreaElement)) {
      return;
    }

    const noteCounterEl = mainEl.querySelector<HTMLElement>('[data-note-counter]');
    if (!noteCounterEl) {
      return;
    }

    const note = target.value;
    noteCounterEl.textContent = `${note.length}/${BILLING_CONFIG.MAX_KITCHEN_NOTE_LENGTH} ký tự`;
    cartStore.saveKitchenNote(note);
  }

  function handleItemNoteInput(e: Event): void {
    const target = e.target;
    if (!(target instanceof HTMLInputElement)) {
      return;
    }

    const cartItemEl = target.closest('[data-cart-item-id]');
    if (!(cartItemEl instanceof HTMLElement)) {
      return;
    }

    const { cartItemId } = cartItemEl.dataset;
    if (!cartItemId) {
      return;
    }

    const itemNote = target.closest<HTMLInputElement>('[data-item-note]');
    if (!itemNote) {
      return;
    }

    cartStore.saveItemNote(cartItemId, itemNote.value);
  }

  function handleCartItemActionsClick(e: MouseEvent): void {
    const target = e.target;
    if (!(target instanceof Element)) {
      return;
    }

    const cartItemEl = target.closest('[data-cart-item-id]');
    if (!(cartItemEl instanceof HTMLElement)) {
      return;
    }

    const { cartItemId } = cartItemEl.dataset;
    if (!cartItemId) {
      return;
    }

    if (target.closest('[data-action="decrease-qty"]')) {
      cartStore.updateQuantity('decrease', cartItemId);
      return;
    }

    if (target.closest('[data-action="increase-qty"]')) {
      cartStore.updateQuantity('increase', cartItemId);
      return;
    }

    if (target.closest('[data-action="remove-item"]')) {
      cartStore.removeItem(cartItemId);
    }
  }

  return unsubscribe;
}
