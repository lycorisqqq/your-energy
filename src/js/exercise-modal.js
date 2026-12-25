import { getExercise, rateExercise } from './api.js';
import { openDialog } from './dialog.js';
import { formatRating, isValidEmail } from './helpers.js';
import { addFavorite, isFavorite, removeFavorite } from './storage.js';
import { exerciseDetails, favoriteButtonContent, ratingInputs } from './templates.js';
import { showToast } from './toast.js';

const exerciseDialog = document.querySelector('[data-exercise-modal]');
const exerciseContent = exerciseDialog.querySelector('[data-dialog-content]');
const ratingDialog = document.querySelector('[data-rating-modal]');
const ratingForm = document.querySelector('[data-rating-form]');
const ratingStars = document.querySelector('[data-rating-stars]');
const ratingValue = document.querySelector('[data-rating-value]');

let isLoading = false;

function toggleFavorite(exercise, button) {
  const wasSaved = isFavorite(exercise._id);
  const isDone = wasSaved ? removeFavorite(exercise._id) : addFavorite(exercise);

  if (!isDone) {
    showToast('Your browser does not allow saving favorites.', 'error');
    return;
  }
  button.innerHTML = favoriteButtonContent(!wasSaved);
  document.dispatchEvent(new CustomEvent('favorites:change'));
}

function showExercise(exercise) {
  exerciseContent.innerHTML = exerciseDetails(exercise, isFavorite(exercise._id));

  const { close, signal } = openDialog(exerciseDialog, {
    onClose: () => {
      exerciseContent.innerHTML = '';
    },
  });

  exerciseContent.addEventListener(
    'click',
    ({ target }) => {
      const favoriteButton = target.closest('[data-favorite]');
      if (favoriteButton) toggleFavorite(exercise, favoriteButton);

      if (target.closest('[data-rate]')) {
        close();
        showRating(exercise);
      }
    },
    { signal }
  );
}

function paintStars(rate) {
  ratingValue.textContent = formatRating(rate);
  ratingStars.querySelectorAll('.star').forEach((star, index) => {
    star.classList.toggle('is-filled', index < rate);
  });
}

function getRatingError({ rate, email }) {
  if (!rate) return 'Please choose a rating.';
  if (!isValidEmail(email)) return 'Please enter a valid email.';
  return null;
}

function showRating(exercise) {
  ratingForm.reset();
  paintStars(0);

  const { close, signal } = openDialog(ratingDialog);
  const submitButton = ratingForm.querySelector('[type="submit"]');

  ratingStars.addEventListener('change', ({ target }) => paintStars(Number(target.value)), {
    signal,
  });

  ratingForm.addEventListener(
    'submit',
    async event => {
      event.preventDefault();
      const formData = new FormData(ratingForm);
      const values = {
        rate: Number(formData.get('rate')),
        email: formData.get('email').trim(),
        review: formData.get('review').trim(),
      };

      const error = getRatingError(values);
      if (error) {
        showToast(error, 'error');
        return;
      }

      submitButton.disabled = true;
      try {
        const updated = await rateExercise(exercise._id, values);
        showToast('Thank you! Your rating has been saved.');
        if (signal.aborted) return;
        close();
        showExercise({ ...exercise, ...updated });
      } catch ({ message }) {
        showToast(message, 'error');
      } finally {
        submitButton.disabled = false;
      }
    },
    { signal }
  );
}

export async function openExercise(id) {
  if (isLoading) return;
  isLoading = true;
  try {
    showExercise(await getExercise(id));
  } catch ({ message }) {
    showToast(message, 'error');
  } finally {
    isLoading = false;
  }
}

export function initExerciseModal() {
  ratingStars.innerHTML = ratingInputs();

  // Одна делегована подія для всіх карток на сторінці
  document.addEventListener('click', ({ target }) => {
    const startButton = target.closest('[data-start]');
    if (startButton) openExercise(startButton.dataset.start);
  });
}
