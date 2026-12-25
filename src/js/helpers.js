import spriteUrl from '../img/sprite.svg';

const EMAIL_PATTERN = /^\w+(\.\w+)?@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/;

const HTML_ENTITIES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

// Дані з сервера вставляються через шаблони, тому екрануємо їх
export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => HTML_ENTITIES[char]);
}

export function icon(name, width, height = width, className = '') {
  return `<svg class="${className}" width="${width}" height="${height}" aria-hidden="true"><use href="${spriteUrl}#${name}"></use></svg>`;
}

export function capitalize(text) {
  const value = String(text ?? '');
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function formatRating(rating) {
  return Number(rating || 0).toFixed(1);
}

export function isValidEmail(email) {
  return EMAIL_PATTERN.test(email);
}
