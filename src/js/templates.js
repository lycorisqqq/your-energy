import { capitalize, escapeHtml, formatRating, icon } from './helpers.js';

const MAX_RATING = 5;

export function categoryCard({ filter, name, imgURL }) {
  return `
    <li>
      <button class="category" type="button" data-category="${escapeHtml(name)}">
        <img class="category-image" src="${escapeHtml(imgURL)}" alt="" width="290" height="242" loading="lazy" />
        <span class="category-title">${escapeHtml(capitalize(name))}</span>
        <span class="category-filter">${escapeHtml(filter)}</span>
      </button>
    </li>`;
}

function cardInfo(label, value) {
  return `
    <div class="card-info-item">
      <dt>${label}:</dt>
      <dd>${escapeHtml(value)}</dd>
    </div>`;
}

export function exerciseCard(exercise, { removable = false } = {}) {
  const { _id, name, rating, burnedCalories, time, bodyPart, target } = exercise;
  const title = escapeHtml(capitalize(name));
  const id = escapeHtml(_id);

  const badge = removable
    ? `<button class="card-remove" type="button" aria-label="Remove ${title} from favorites" data-remove="${id}">${icon('trash', 18)}</button>`
    : `<span class="card-rating" role="img" aria-label="Rating ${formatRating(rating)} out of ${MAX_RATING}">${formatRating(rating)}${icon('rate', 18, 18, 'star is-filled')}</span>`;

  return `
    <li class="card">
      <div class="card-top">
        <span class="card-label">Workout</span>
        ${badge}
        <button class="card-start" type="button" aria-label="Start ${title}" data-start="${id}">Start ${icon('arrow', 18)}</button>
      </div>
      <h3 class="card-title">
        <span class="card-icon">${icon('runner', 14, 16)}</span>
        <span class="card-name">${title}</span>
      </h3>
      <dl class="card-info">
        ${cardInfo('Burned calories', `${burnedCalories} / ${time} min`)}
        ${cardInfo('Body part', capitalize(bodyPart))}
        ${cardInfo('Target', capitalize(target))}
      </dl>
    </li>`;
}

function stars(rating) {
  return Array.from({ length: MAX_RATING }, (_, index) =>
    icon('rate', 18, 18, index < Math.round(rating) ? 'star is-filled' : 'star')
  ).join('');
}

export function favoriteButtonContent(isSaved) {
  return isSaved
    ? `Remove from favorites ${icon('trash', 18)}`
    : `Add to favorites ${icon('heart', 18)}`;
}

function modalInfo(label, value) {
  return `
    <div>
      <dt>${label}</dt>
      <dd>${escapeHtml(value)}</dd>
    </div>`;
}

export function exerciseDetails(exercise, isSaved) {
  const { name, rating, gifUrl, target, bodyPart, equipment, popularity } = exercise;
  const { burnedCalories, time, description } = exercise;
  const title = escapeHtml(capitalize(name));
  const media = gifUrl
    ? `<img class="details-media" src="${escapeHtml(gifUrl)}" alt="How to do ${title}" width="270" height="259" />`
    : '';

  return `
    <button class="modal-close" type="button" aria-label="Close" data-close>${icon('close', 28)}</button>
    <div class="details">
      ${media}
      <div class="details-body">
        <h2 class="details-title" id="exercise-modal-title">${title}</h2>
        <p class="details-rating" role="img" aria-label="Rating ${formatRating(rating)} out of ${MAX_RATING}">
          <span>${formatRating(rating)}</span>${stars(rating)}
        </p>
        <dl class="details-info">
          ${modalInfo('Target', capitalize(target))}
          ${modalInfo('Body Part', capitalize(bodyPart))}
          ${modalInfo('Equipment', capitalize(equipment))}
          ${modalInfo('Popular', popularity)}
          ${modalInfo('Burned calories', `${burnedCalories}/${time} min`)}
        </dl>
        <p class="details-description">${escapeHtml(description)}</p>
        <div class="details-actions">
          <button class="button" type="button" data-favorite>${favoriteButtonContent(isSaved)}</button>
          <button class="button button-outline" type="button" data-rate>Give a rating</button>
        </div>
      </div>
    </div>`;
}

export function ratingInputs() {
  return Array.from({ length: MAX_RATING }, (_, index) => {
    const value = index + 1;
    const label = value === 1 ? '1 star' : `${value} stars`;
    return `
      <label class="rating-star">
        <input class="visually-hidden" type="radio" name="rate" value="${value}" aria-label="${label}" />
        ${icon('rate', 24, 24, 'star')}
      </label>`;
  }).join('');
}

export function emptyMessage(text) {
  return `<p class="empty">${escapeHtml(text)}</p>`;
}
