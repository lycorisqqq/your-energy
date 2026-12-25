import { getCategories, getExercises } from './api.js';
import { capitalize } from './helpers.js';
import { renderPagination } from './pagination.js';
import { categoryCard, emptyMessage, exerciseCard } from './templates.js';

const TABLET_QUERY = '(min-width: 768px)';
const CATEGORY_LIMIT = { mobile: 9, tablet: 12 };
const EXERCISE_LIMIT = { mobile: 8, tablet: 10 };

const section = document.querySelector('#exercises');
const content = document.querySelector('[data-content]');
const pagination = document.querySelector('[data-pagination]');
const filters = document.querySelector('[data-filters]');
const categoryName = document.querySelector('[data-category-name]');
const searchForm = document.querySelector('[data-search]');
const searchClear = document.querySelector('[data-search-clear]');
const searchInput = searchForm.elements.keyword;

// category === null означає, що показано список категорій
const state = { filter: 'Muscles', category: null, keyword: '', page: 1 };
let lastRequestId = 0;

function getLimit(limits) {
  return window.matchMedia(TABLET_QUERY).matches ? limits.tablet : limits.mobile;
}

function updateHead() {
  categoryName.textContent = state.category ? capitalize(state.category) : '';
  searchForm.hidden = !state.category;
  searchClear.hidden = !searchInput.value;

  filters.querySelectorAll('[data-filter]').forEach(button => {
    const isActive = button.dataset.filter === state.filter;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', isActive);
  });
}

function fetchItems() {
  const { filter, category, keyword, page } = state;
  return category
    ? getExercises({ filter, category, keyword, page, limit: getLimit(EXERCISE_LIMIT) })
    : getCategories({ filter, page, limit: getLimit(CATEGORY_LIMIT) });
}

function getItemsMarkup(items) {
  if (!items.length) {
    return emptyMessage(
      state.category
        ? 'Unfortunately, no results were found. You may want to consider other search options to find the exercise you are looking for.'
        : 'There are no categories for this filter yet.'
    );
  }
  return state.category
    ? `<ul class="cards">${items.map(item => exerciseCard(item)).join('')}</ul>`
    : `<ul class="categories">${items.map(categoryCard).join('')}</ul>`;
}

async function render() {
  lastRequestId += 1;
  const requestId = lastRequestId;
  updateHead();
  content.setAttribute('aria-busy', 'true');

  try {
    const { results, totalPages } = await fetchItems();
    // Якщо користувач уже перемкнув щось інше, стара відповідь не потрібна
    if (requestId !== lastRequestId) return;
    content.innerHTML = getItemsMarkup(results);
    renderPagination(pagination, state.page, Number(totalPages) || 0);
  } catch ({ message }) {
    if (requestId !== lastRequestId) return;
    content.innerHTML = emptyMessage(message);
    renderPagination(pagination, 1, 0);
  }
  content.setAttribute('aria-busy', 'false');
}

function update(changes) {
  Object.assign(state, changes);
  render();
}

function handleFilterClick({ target }) {
  const button = target.closest('[data-filter]');
  if (!button) return;
  searchForm.reset();
  update({ filter: button.dataset.filter, category: null, keyword: '', page: 1 });
}

function handleContentClick({ target }) {
  const button = target.closest('[data-category]');
  if (!button) return;
  searchForm.reset();
  update({ category: button.dataset.category, keyword: '', page: 1 });
  section.scrollIntoView();
}

function handlePageClick({ target }) {
  const button = target.closest('[data-page]');
  if (!button) return;
  update({ page: Number(button.dataset.page) });
  section.scrollIntoView();
}

function handleSearch(event) {
  event.preventDefault();
  update({ keyword: searchInput.value.trim().toLowerCase(), page: 1 });
}

function handleSearchClear() {
  searchForm.reset();
  searchInput.focus();
  update({ keyword: '', page: 1 });
}

export function initCatalog() {
  filters.addEventListener('click', handleFilterClick);
  content.addEventListener('click', handleContentClick);
  pagination.addEventListener('click', handlePageClick);
  searchForm.addEventListener('submit', handleSearch);
  searchClear.addEventListener('click', handleSearchClear);
  searchInput.addEventListener('input', () => {
    searchClear.hidden = !searchInput.value;
  });
  render();
}
