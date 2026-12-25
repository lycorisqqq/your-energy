import { getQuote } from './api.js';
import { getSavedQuote, saveQuote } from './storage.js';

function getToday() {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].join('-');
}

// Запит іде лише раз на добу, решту часу цитата береться з localStorage
async function loadQuote() {
  const today = getToday();
  const saved = getSavedQuote();
  if (saved?.date === today && saved.quote) return saved;

  const { quote, author } = await getQuote();
  const fresh = { quote, author, date: today };
  saveQuote(fresh);
  return fresh;
}

export async function initQuote() {
  const textElement = document.querySelector('[data-quote-text]');
  const authorElement = document.querySelector('[data-quote-author]');

  try {
    const { quote, author } = await loadQuote();
    textElement.textContent = quote;
    authorElement.textContent = author;
  } catch {
    textElement.textContent = 'The quote is not available right now.';
  }
}
