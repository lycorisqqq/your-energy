const BASE_URL = 'https://your-energy.b.goit.study/api';

// Назва фільтра в інтерфейсі -> назва параметра в API
const FILTER_PARAMS = {
  Muscles: 'muscles',
  'Body parts': 'bodypart',
  Equipment: 'equipment',
};

async function request(path, options) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, options);
  } catch {
    throw new Error('No connection to the server. Please try again later.');
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }
  return data;
}

function sendJson(path, method, body) {
  return request(path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

export function getQuote() {
  return request('/quote');
}

export function getCategories({ filter, page, limit }) {
  return request(`/filters?${new URLSearchParams({ filter, page, limit })}`);
}

export function getExercises({ filter, category, keyword, page, limit }) {
  const params = new URLSearchParams({
    [FILTER_PARAMS[filter]]: category,
    page,
    limit,
  });
  if (keyword) params.set('keyword', keyword);
  return request(`/exercises?${params}`);
}

export function getExercise(id) {
  return request(`/exercises/${id}`);
}

export function rateExercise(id, { rate, email, review }) {
  // API очікує поля rate та email, коментар необов'язковий
  return sendJson(`/exercises/${id}/rating`, 'PATCH', {
    rate,
    email,
    ...(review && { review }),
  });
}

export function subscribe(email) {
  return sendJson('/subscription', 'POST', { email });
}
