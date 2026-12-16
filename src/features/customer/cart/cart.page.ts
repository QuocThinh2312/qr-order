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

export function mountCartPage(root: HTMLElement): void {
  const mainEl = mountCustomerLayout(root);
  updateActiveBottomNav(root, '/cart');

  const tableOrderInfo = createTableOrderInfo(20, 1);
  const cartItemsSection = createCartItemsSection();
  const kitchenNote = createKitchenNote();
  const paymentSummary = createPaymentSummary();
  const submitOrder = createSubmitOrder(20);
  mainEl.append(tableOrderInfo, cartItemsSection, kitchenNote, paymentSummary, submitOrder);

  cartItemsSection.addEventListener('click', handleCartItemActionsClick);

  const noteEl = mainEl.querySelector<HTMLElement>('#kitchen-note');
  if (!noteEl) {
    return;
  }

  noteEl.addEventListener('input', handleNoteInput);

  function handleNoteInput(e: InputEvent): void {
    const target = e.target;
    if (!(target instanceof HTMLTextAreaElement)) {
      return;
    }

    const noteCounterEl = mainEl.querySelector<HTMLElement>('[data-note-counter]');
    if (!noteCounterEl) {
      return;
    }

    const MAX_LENGTH = 120;
    noteCounterEl.textContent = `${target.value.length}/${MAX_LENGTH} ký tự`;
  }

  function handleCartItemActionsClick(e: MouseEvent): void {
    const currTarget = e.currentTarget;
    if (!(currTarget instanceof HTMLElement)) {
      return;
    }

    const target = e.target;
    if (!(target instanceof Element)) {
      return;
    }

    const cartItemEl = target.closest('[data-cart-item-id]');
    if (!(cartItemEl instanceof HTMLElement)) {
      return;
    }

    const cartItemId = cartItemEl.dataset.cartItemId;
    if (!cartItemId) {
      return;
    }

    const decreaseQtyBtn = target.closest('[data-action="decrease-qty"]');
    const increaseQtyBtn = target.closest('[data-action="increase-qty"]');
    const removeBtn = target.closest('[data-action="remove-item"]');
    if (!decreaseQtyBtn && !increaseQtyBtn && !removeBtn) {
      return;
    }

    if (decreaseQtyBtn) {
      const qty = cartStore.updateQuantity('decrease', cartItemId);

      if (qty <= 0) {
        const cartItemContainerEl = cartItemEl.closest('li');
        if (!cartItemContainerEl) {
          return;
        }

        cartItemContainerEl.remove();
        cartStore.removeItem(cartItemId);
      }

      const subtotal = cartStore.getSubtotalById(cartItemId);
      updateCartItem(cartItemEl, qty, subtotal);
    } else if (increaseQtyBtn) {
      const qty = cartStore.updateQuantity('increase', cartItemId);
      const subtotal = cartStore.getSubtotalById(cartItemId);
      updateCartItem(cartItemEl, qty, subtotal);
    } else if (removeBtn) {
      const cartItemContainerEl = cartItemEl.closest('li');
      if (!cartItemContainerEl) {
        return;
      }

      cartItemContainerEl.remove();
      cartStore.removeItem(cartItemId);
    }

    const cartTotalItems = cartStore.getTotalItems();
    const cartTotalCountEl = currTarget.querySelector<HTMLSpanElement>('[data-cart-total-count]');
    if (!cartTotalCountEl) {
      return;
    }

    updateCartTotalCount(cartTotalCountEl, cartTotalItems);

    const { grandTotal } = cartStore.getSummary();
    const submitOrderBtn = mainEl.querySelector<HTMLButtonElement>('[data-action="submit-order"]');
    if (!submitOrderBtn) {
      return;
    }

    updateSubmitOrder(submitOrderBtn, grandTotal, cartTotalItems);

    const paymentSummaryEl = mainEl.querySelector<HTMLElement>('[data-payment-summary]');
    if (!paymentSummaryEl) {
      return;
    }

    updatePaymentSummary(paymentSummaryEl, cartStore.getSummary());
  }
}
