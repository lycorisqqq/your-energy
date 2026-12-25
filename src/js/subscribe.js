import { subscribe } from './api.js';
import { isValidEmail } from './helpers.js';
import { showToast } from './toast.js';

export function initSubscribe() {
  const form = document.querySelector('[data-subscribe]');
  const submitButton = form.querySelector('[type="submit"]');

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const email = form.elements.email.value.trim();

    if (!isValidEmail(email)) {
      showToast('Please enter a valid email.', 'error');
      form.elements.email.focus();
      return;
    }

    submitButton.disabled = true;
    try {
      const { message } = await subscribe(email);
      showToast(message || 'Thank you for subscribing!');
      form.reset();
    } catch ({ message }) {
      showToast(message, 'error');
    } finally {
      submitButton.disabled = false;
    }
  });
}
