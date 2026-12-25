const TOAST_DELAY = 5000;

const toast = document.querySelector('[data-toast]');
let timerId = null;

function hideToast() {
  toast.classList.remove('is-visible');
  if (toast.hidePopover && toast.matches(':popover-open')) toast.hidePopover();
}

export function showToast(message, type = 'success') {
  clearTimeout(timerId);
  hideToast();
  // popover показує повідомлення поверх відкритого модального вікна
  if (toast.showPopover) toast.showPopover();
  toast.textContent = message;
  toast.classList.toggle('is-error', type === 'error');
  toast.classList.add('is-visible');
  timerId = setTimeout(hideToast, TOAST_DELAY);
}
