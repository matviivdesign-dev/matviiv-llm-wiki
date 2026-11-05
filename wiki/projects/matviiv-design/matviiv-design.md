---
type: project
title: "matviiv.design"
created: 2026-09-12
updated: 2026-10-29
status: active
sources:
  - raw/projects/matviiv-design/2026-10-29-site-audit-and-fixes.md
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

## Зараз (2026-10-29)

- Код: три коміти в git (останній `150b7f2`), поверх них незакомічені зміни двох сесій — чужі 35 файлів (анімації,
  dev-grid, повідомлення) і правки аудиту цієї сесії (~20 файлів). Dev-сервер http://localhost:3004.
- Після аудиту й правок 2026-10-29 обидві сторінки статичні (SSG), Lighthouse mobile 70 → 100, accessibility 91 → 96,
  стартовий JS 324 → 189 KB gzip, body-шрифт woff2. Огляд — [[2026-10-29-matviiv-design-audit]].
- Специфікація: `~/matviiv.design/SPEC.md` (2026-10-29, англійською) — актуальний опис стеку, рендерингу,
  дизайн-системи, анімацій і бюджетів. README застарів (2026-10-29): «no WebGL», плейсхолдери шрифтів, `middleware.ts`.
- Контент — плейсхолдери: кейси 3–9, соцлінки, пошта hello@, Contact-лінки й Download, лічильники меню. Display-шрифт —
  Geist замість Helvetica Neue.
- SEO-статті: конвеєр [[seo-content-pipeline]], стаття №1 [[ai-responsive-design]] — стан 2026-09-12, з тих пір без руху.

## Наступний крок (2026-10-29)

1. Богдан: закомітити правки в `~/matviiv.design` по шляхах (у дереві чужі зміни) і відповісти на питання у [[waiting]]
   (англійські заголовки в /uk, перенос правил у стартер-кіт).
2. Замінити плейсхолдери контенту (список у SPEC §11) і покласти ліцензійний Helvetica Neue.
3. Перед деплоєм: `NEXT_PUBLIC_SITE_URL`, Web Analytics / Speed Insights, Sentry DSN на Vercel.
4. SEO: інтерв'ю для [[ai-responsive-design]] (крок з 2026-09-12 стоїть).

## Рішення

- [[2026-10-29-site-static-lazy-sentry-woff2]] — статичний рендер через `setRequestLocale`, Sentry у браузері лише з
  error boundary, шрифти тільки woff2.

## Сторінки проекту

- [[matviiv-design-log]] — журнал сесій (2026-09-12 → 2026-10-29)
- [[2026-10-29-matviiv-design-audit]] — останній огляд: знахідки аудиту, що виправлено, цифри до/після
- [[seo-content-pipeline]] — конвеєр SEO-статей: агенти, режими, рішення
- [[ai-responsive-design]] — стаття №1: AI і адаптивність (у роботі)
- `~/matviiv.design/SPEC.md` — специфікація сайту (у репозиторії, поза wiki)

Питання до Богдана — тільки у [[waiting]].
