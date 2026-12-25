import { openDialog } from './dialog.js';
import { initExerciseModal } from './exercise-modal.js';
import { initQuote } from './quote.js';
import { initSubscribe } from './subscribe.js';

const TO_TOP_OFFSET = 600;

function markCurrentPage() {
  const isFavorites = window.location.pathname.includes('favorites');
  document.querySelectorAll('.nav-link, .menu-link').forEach(link => {
    const isCurrent = link.getAttribute('href').includes('favorites') === isFavorites;
    if (isCurrent) link.setAttribute('aria-current', 'page');
  });
}

function initMenu() {
  const menu = document.querySelector('[data-menu]');
  const openButton = document.querySelector('[data-menu-open]');
  openButton.addEventListener('click', () => {
    const { close, signal } = openDialog(menu);
    // На планшеті меню вже видно в шапці, тому мобільне закриваємо
    window
      .matchMedia('(min-width: 768px)')
      .addEventListener('change', close, { signal });
  });
}

function initToTop() {
  const button = document.querySelector('[data-to-top]');
  window.addEventListener(
    'scroll',
    () => {
      button.hidden = window.scrollY < TO_TOP_OFFSET;
    },
    { passive: true }
  );
  button.addEventListener('click', () => window.scrollTo({ top: 0 }));
}

// Усе, що однакове на обох сторінках
export function initLayout() {
  markCurrentPage();
  initMenu();
  initToTop();
  initSubscribe();
  initExerciseModal();
  initQuote();
}
