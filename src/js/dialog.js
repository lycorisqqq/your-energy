// Спільна логіка мобільного меню та обох модальних вікон.
// Закриття: хрестик, Escape, клік по фону. Перед закриттям слухачі знімаються.
export function openDialog(dialog, { onClose } = {}) {
  const controller = new AbortController();
  const { signal } = controller;

  function close() {
    if (signal.aborted) return;
    controller.abort();
    dialog.close();
    document.body.classList.remove('is-locked');
    onClose?.();
  }

  dialog.addEventListener(
    'click',
    ({ target }) => {
      if (target === dialog || target.closest('[data-close]')) close();
    },
    { signal }
  );

  document.addEventListener(
    'keydown',
    event => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      close();
    },
    { signal }
  );

  // Системна кнопка «Назад» на телефонах
  dialog.addEventListener(
    'cancel',
    event => {
      event.preventDefault();
      close();
    },
    { signal }
  );

  document.body.classList.add('is-locked');
  dialog.showModal();

  return { close, signal };
}
