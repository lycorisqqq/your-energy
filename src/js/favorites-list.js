import { getFavorites, removeFavorite } from './storage.js';
import { emptyMessage, exerciseCard } from './templates.js';

const EMPTY_TEXT =
  "It appears that you haven't added any exercises to your favorites yet. To get started, you can add exercises that you like to your favorites for easier access in the future.";

const container = document.querySelector('[data-favorites]');

function render() {
  const favorites = getFavorites();
  container.innerHTML = favorites.length
    ? `<ul class="cards">${favorites.map(item => exerciseCard(item, { removable: true })).join('')}</ul>`
    : emptyMessage(EMPTY_TEXT);
}

export function initFavorites() {
  container.addEventListener('click', ({ target }) => {
    const button = target.closest('[data-remove]');
    if (!button) return;
    removeFavorite(button.dataset.remove);
    render();
  });

  // Зміни з модального вікна та з іншої вкладки браузера
  document.addEventListener('favorites:change', render);
  window.addEventListener('storage', render);
  render();
}
