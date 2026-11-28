---
type: project
title: "matviiv.design"
created: 2026-09-12
updated: 2026-11-01
status: active
sources:
  - raw/projects/matviiv-design/2026-10-29-site-audit-and-fixes.md
  - raw/projects/matviiv-design/2026-11-01-home-rebuild-chess-products.md
tags: [site, nextjs]
---
# matviiv.design

Особистий сайт-портфоліо Богдана. Позиціонування з копірайту: «Digital Designer & Web Developer — I design and build
complete digital products — corporate sites, landing pages, and online stores — from design to backend». Читач — замовник
сайту; друга аудиторія — колеги-дизайнери й розробники. Репозиторій `~/matviiv.design` (Next.js 16, en/uk, акцент-шейдер
на всю сторінку), зібраний на стартер-кіті `matviiv-starter-kit`. Історія — [[matviiv-design-log]]; джерела —
`raw/projects/matviiv-design/`. Батьківська сторінка — [[me]].

## Мета

Сайт, який приводить замовників на повний цикл «дизайн + розробка від однієї людини», і майданчик для експертних статей
(SEO-просування). Домен і дата запуску — питання у [[waiting]] (з 2026-09-12).

## Зараз (2026-11-01)

- Нова головна за Figma 7735 лежить у двох worktree, нічого не запушено:
  - `~/matviiv.design-layout`, гілка `feat/layout-7735-807`, `899d875`, dev :3010. Головна за кадрами 7735, пласкі
    шахи проти Stockfish на слабі.
  - `~/matviiv.design-chess3d`, гілка `feat/chess-3d`, `c6ade6c`, dev :3011. Містить усю layout-гілку, 3D-шахи поверх
    сторінки, секцію Products і екран Otti.app з промо Otie. Цю версію Богдан дивився останньою.
- Спільний checkout `~/matviiv.design` на `feat/hero-3d-logo` з 62 чужими незакоміченими змінами (2026-11-01).
- Головна (2026-11-01): hero, біла картка intro з портретом і темний слаб з конем, обидва з паралаксом. Далі Products і
  зафіксований екран продукту. Кейси, services, меню, Insights і Contact з головної прибрано, компоненти лишились у коді.
- Аудит 2026-10-29 (SSG, Lighthouse mobile 100) міряно на старій головній. На новій не переміряно: додались three.js,
  12 МБ моделі шахів і 5.5 МБ відео (2026-11-01). Огляд аудиту — [[2026-10-29-matviiv-design-audit]].
- `SPEC.md` від 2026-10-29 описує стару головну.
- Контент-плейсхолдери з аудиту лишаються. SEO-статті стоять з 2026-09-12: [[seo-content-pipeline]],
  [[ai-responsive-design]].

## Наступний крок (2026-11-01)

1. Богдан: вирішити, яка гілка стає основною, і дати команду на push. Питання у [[waiting]].
2. Додати кредит CC BY для моделі шахів на сторінці, перевірити Safari й мобільні.
3. Переміряти Lighthouse на новій головній і оновити `SPEC.md`.
4. Кроки з 2026-10-29 у силі: контент, Helvetica Neue, змінні Vercel, інтерв'ю для статті.

## Рішення

- [[2026-10-29-site-static-lazy-sentry-woff2]] — статичний рендер через `setRequestLocale`, Sentry у браузері лише з
  error boundary, шрифти тільки woff2.
- [[2026-11-01-open-source-3d-asset-over-hand-built]] — для 3D-шахів взято відкриту модель Khronos замість фігур,
  зібраних власноруч.

## Сторінки проекту

- [[matviiv-design-log]] — журнал сесій (2026-09-12 → 2026-11-01)
- [[2026-10-29-matviiv-design-audit]] — останній огляд: знахідки аудиту, що виправлено, цифри до/після
- [[seo-content-pipeline]] — конвеєр SEO-статей: агенти, режими, рішення
- [[ai-responsive-design]] — стаття №1: AI і адаптивність (у роботі)
- `~/matviiv.design/SPEC.md` — специфікація сайту (у репозиторії, поза wiki)

Питання до Богдана — тільки у [[waiting]].
