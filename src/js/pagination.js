import { icon } from './helpers.js';

const VISIBLE_PAGES = 3;

function arrow(page, label, iconName, isDisabled, isBack = false) {
  const className = isBack ? 'page-arrow is-back' : 'page-arrow';
  return `<button class="${className}" type="button" aria-label="${label}" data-page="${page}" ${isDisabled ? 'disabled' : ''}>${icon(iconName, 20)}</button>`;
}

function getVisiblePages(current, total) {
  const lastStart = Math.max(1, total - VISIBLE_PAGES + 1);
  const start = Math.min(Math.max(1, current - 1), lastStart);
  const length = Math.min(VISIBLE_PAGES, total);
  return Array.from({ length }, (_, index) => start + index);
}

export function renderPagination(container, current, total) {
  container.hidden = total <= 1;
  if (total <= 1) {
    container.innerHTML = '';
    return;
  }

  const pages = getVisiblePages(current, total);
  const hasArrows = total > VISIBLE_PAGES;
  const dots = '<span class="page-dots" aria-hidden="true">...</span>';

  const numbers = pages
    .map(page => {
      const isCurrent = page === current;
      const state = isCurrent ? 'aria-current="page"' : '';
      return `<button class="page${isCurrent ? ' is-active' : ''}" type="button" aria-label="Page ${page}" ${state} data-page="${page}">${page}</button>`;
    })
    .join('');

  container.innerHTML = [
    hasArrows ? arrow(1, 'First page', 'last', current === 1, true) : '',
    hasArrows ? arrow(current - 1, 'Previous page', 'next', current === 1, true) : '',
    pages[0] > 1 ? dots : '',
    numbers,
    pages.at(-1) < total ? dots : '',
    hasArrows ? arrow(current + 1, 'Next page', 'next', current === total) : '',
    hasArrows ? arrow(total, 'Last page', 'last', current === total) : '',
  ].join('');
}
