# Конструктор сайтів у module.build

Дата: 2026-10-13. Контекст: дослідження open-source конструкторів і рекомендація для наявного продукту.

Богдан: «а дослід будь ласка чи є якісь опенсорс конструктори сайтів».
Уточнення: «щоб ти порекоментував імплементувати в мій module як конструктор».
Це запит рекомендації; бібліотеку ще не обрано рішенням користувача, реалізація не починалась.

## Перевірений контекст

Прочитано wiki module-build, module-build-next, module-build-sitemap, me та локальний код
`~/module.build-next` (HEAD під час огляду `9c8df30`; огляд робочих файлів, не тестування).

- `packages/app/package.json`: React 19, TypeScript, Vite; власні пакети model/application/canvas.
- `README.md`: дизайн-полотно використовує Penpot render-wasm, Rust/Skia; дизайн-компоненти не є готовими React-компонентами сайту.
- `packages/model/src/sitemap.ts`: SitePage, SiteSection, глобальні секції, Yjs map sitemaps, власний UndoManager.
- `packages/app/src/routes/Workspace.tsx`: окремі поверхні редагування, зокрема SitemapPage.
- `packages/model/src/versions.ts`: VERSION_MAPS містить nodes/styles/variables/boards/flows/scenes/sitemaps; майбутнього website сховища немає.
- `AGENTS.md`: модель не залежить від renderer/DOM, спільні UI/AI зміни проходять через application.

## Зовнішні джерела

Перевірено 2026-10-13:

- https://github.com/GrapesJS/grapesjs — відкрите ядро, BSD-3-Clause, редактор HTML-шаблонів.
- https://github.com/GrapesJS/react — власні React-панелі навколо полотна, підтримка React 19 у v2; це не renderer React-компонентів усередині полотна.
- https://grapesjs.com/docs/modules/Storage.html — зберігати повний project JSON; HTML/CSS недостатньо для відновлення редакторських даних.
- https://grapesjs.com/docs/modules/Components — модель компонентів, стилі та експорт HTML.
- https://github.com/GrapesJS/studio/blob/main/LICENSE.md — Studio SDK має окрему пропрієтарну ліцензію.
- https://puckeditor.com/docs/integrating-puck/component-configuration — конфігурація власних React-компонентів, полів і renderer.
- https://docs.webstudio.is/university/self-hosting — self-hosting редактора для production поки не рекомендовано документацією.

## Рекомендація асистента

За припущенням, що потрібен дизайнерський конструктор із вільним редагуванням HTML/CSS, почати з GrapesJS core
та власного Website-режиму у module. Puck — альтернатива для каталогу наперед підготовлених React-блоків.
Пілот має перевірити інтеграцію документа, UI/AI операцій, Undo, save/reload/restore і двох клієнтів.
Зберігання одного JSON blob у Yjs саме по собі не дає коректного конкурентного редагування.
Конвертація довільного дизайн-макета у responsive web-сторінку потребує окремого адаптера.
