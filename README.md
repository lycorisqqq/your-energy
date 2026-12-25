# Your Energy

Односторінковий застосунок для пошуку вправ. Курсова робота з дисципліни
«Основи веб-розробки (JavaScript)».

**Жива сторінка:** https://lycorisqqq.github.io/your-energy/

## Можливості

- фільтри Muscles, Body parts, Equipment і категорії до кожного з них;
- список вправ обраної категорії, пошук за назвою, серверна пагінація;
- модальне вікно вправи та окреме вікно з оцінкою;
- сторінка Favorites, вправи зберігаються у `localStorage`;
- цитата дня: запит до сервера один раз на добу;
- підписка на розсилку;
- адаптивна верстка: 375, 768 і 1440 px.

## Запуск

```bash
npm install
npm run dev
```

Продакшн-збірка: `npm run build`. Деплой на GitHub Pages запускається
автоматично після пушу в `main`.

## Технології

HTML, CSS, JavaScript без фреймворків, Vite. Проєкт створено на базі
[vanilla-app-template](https://github.com/goitacademy/vanilla-app-template).

API: https://your-energy.b.goit.study/api-docs/

## Структура `src`

- `partials/` — HTML-фрагменти (шапка, футер, секції);
- `css/` — стилі, окремий файл на кожен блок;
- `js/api.js` — усі запити до сервера;
- `js/storage.js` — робота з `localStorage`;
- `js/catalog.js` — фільтри, категорії, вправи, пошук;
- `js/exercise-modal.js` — вікна вправи й оцінки;
- `js/favorites-list.js` — список улюблених;
- `js/templates.js` — розмітка карток і вікон.
