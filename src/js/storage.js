const FAVORITES_KEY = 'your-energy-favorites';
const QUOTE_KEY = 'your-energy-quote';

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    // Сховище може бути вимкнене або переповнене
    return false;
  }
}

export function getFavorites() {
  const favorites = read(FAVORITES_KEY, []);
  return Array.isArray(favorites) ? favorites : [];
}

export function isFavorite(id) {
  return getFavorites().some(({ _id }) => _id === id);
}

export function addFavorite(exercise) {
  if (isFavorite(exercise._id)) return true;
  return write(FAVORITES_KEY, [...getFavorites(), exercise]);
}

export function removeFavorite(id) {
  return write(
    FAVORITES_KEY,
    getFavorites().filter(({ _id }) => _id !== id)
  );
}

export function getSavedQuote() {
  return read(QUOTE_KEY, null);
}

export function saveQuote(quote) {
  write(QUOTE_KEY, quote);
}
