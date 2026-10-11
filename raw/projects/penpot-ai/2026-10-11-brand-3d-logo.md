# module.build: 2026-10-11 — 3D-логотип усюди

Сесія Claude Code `matviiv-llm-wiki-31` (продовження `4c9a2808`). Богдан: «імлементуй будь ласка всюди ось цей логотип»
— проєкт Claude Design «module.build», файл «Brand 3D.html» (з ним `mark3d.js`).

Логотип: ізометричний 3D-куб із трьох модулів — графітові грані, світлі шви, світне ядро; синій `#2e6bff`; іконка
застосунку (iOS, macOS, темна), знак окремо (прозорий), локапи на синьому / темному (знак у синій плитці) / світлому;
назва — Geist SemiBold, крапка синя (на синьому — темна).

Зроблено (`main` `c050bbf`, збірка `224e2fd`, без push):
- `brand/mark3d.js` — будівник знака з дизайну без змін; `brand/render.mjs` малює його так само, як дизайн (та сама
  камера, матеріали, світіння, локапи) у Chromium Playwright з three.js із node_modules: `mark-*.png`, `tile-*.png`,
  `icon-ios|macos|dark-1024.png`, `apple-touch-icon.png`, `favicon.png`/`.ico`, `logo-blue|dark|light.png`,
  `link-preview.png` (синій локап на 1200×630). Порівняно з самою сторінкою дизайну — збігається.
- Geist SemiBold (латиниця) з ліцензією SIL OFL 1.1 — у `brand/fonts/`, у THIRD-PARTY-NOTICES. Старий `mark.svg`
  (чотири квадрати) прибрано.
- Де видно: іконка вкладки й прев'ю посилань; символи логотипа Penpot (плитка; назва з синьою крапкою); сторінка входу
  й «About module.build» — плитка в темній темі, сам куб у світлій (як локапи дизайну); кнопка дому у файлі — плитка
  замість сітки (сітка лишилась іконкою «Go to dashboard» у її меню). Патч фронтенда `acc8827ca625`.
- Перевірено: `brand.mjs` (10), `fresh-js`, `internals`, `smoke` — на staging і на живому; знімки при 2× у темній і
  світлій темі. Наші файли віддаються з `no-cache`, тож новий знак з'являється після звичайного перезавантаження.
- Позиціонування того ж дня (розмова): «Modules, not tools.» / «Sitemap to motion. One space.»; дев'ять інструментів
  (UI design, Whiteboard, Sitemaps, Motion design, 3D scenes, AI images, Presentations, AI assistant, Moodboards);
  на сайті — «Private beta»; публічний репозиторій відкладено. Думка Claude, рішення Богдана — TBD.
