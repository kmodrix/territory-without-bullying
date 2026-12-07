# Территория без буллинга

Информационный сайт для подростков 12-17 лет: помогает понять, что такое буллинг, распознать тревожные признаки и выбрать безопасный следующий шаг.

[![Astro](https://img.shields.io/badge/Astro-5-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/ru/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/ru/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)](https://developer.mozilla.org/ru/docs/Web/CSS)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)](https://www.npmjs.com/)

## О проекте

Территория без буллинга объясняет сложную тему простым языком. На сайте можно пройти самопроверку, составить чек-лист наблюдений, найти советы для своей ситуации и контакты поддержки.

## Разделы сайта

| Раздел | Адрес | Содержание |
| --- | --- | --- |
| Главная | `/` | Знакомство с проектом и переходы к основным материалам |
| Что такое буллинг | `/what-is-bullying/` | Формы травли и отличие буллинга от конфликта |
| Распознать | `/recognize/` | Самопроверка из пяти вопросов и чек-лист признаков |
| Что делать | `/what-to-do/` | Советы для тех, кого травят, свидетелей и тех, кто обижает других |
| Получить помощь | `/get-help/` | Телефоны поддержки, организации, демонстрационная форма и информация о конфиденциальности |

## Возможности

- Адаптивная навигация и вёрстка для телефонов, планшетов и компьютеров.
- Интерактивная самопроверка с результатом и возможностью пройти её заново.
- Чек-лист с сохранением выбранных пунктов в браузере.
- Карточки советов с переключением сторон и выделением по ситуации.
- Проверка полей демонстрационной формы без отправки данных.
- Навигация с клавиатуры, заметный индикатор фокуса и поддержка уменьшенной анимации.
- Общие шапка и подвал на всех страницах.

## Технологии

- **Astro 5** — компоненты, маршруты и генерация статических HTML-страниц.
- **Bootstrap 5.3** — базовые стили и мобильное меню.
- **TypeScript / JavaScript** — интерактивная логика без дополнительных UI-фреймворков.
- **HTML и CSS** — семантическая разметка, адаптивная сетка, анимации и дизайн-токены.
- **Node.js и npm** — локальная разработка, управление зависимостями и сборка.
- **Nunito Sans и Lato** — шрифты, подключённые через Google Fonts.

## Локальный запуск

Рекомендуется **Node.js 22.12+** с npm.

```bash
npm ci
npm run dev
```

Сайт будет доступен по адресу **http://localhost:4321**. Если порт занят, используйте адрес, указанный в терминале.


## Данные и конфиденциальность

- Отметки чек-листа сохраняются локально в `localStorage` под ключом `bullying-checklist`. Их можно сбросить на странице самопроверки.
- Форма обратной связи работает **только в демонстрационном режиме**: имя, email и сообщение не отправляются на сервер и не сохраняются сайтом в cookies или `localStorage`.
- Для реальной помощи следует использовать контакты, указанные в разделе «Получить помощь», а не демонстрационную форму.
- Для загрузки шрифтов браузер обращается к Google Fonts.

## Сборка и публикация

```bash
npm run build
npm run preview
```
