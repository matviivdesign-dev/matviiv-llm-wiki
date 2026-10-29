---
type: journal
title: "matviiv.design — журнал"
created: 2026-10-29
updated: 2026-10-29
sources:
  - raw/projects/matviiv-design/2026-10-29-site-audit-and-fixes.md
tags: [site]
---
# matviiv.design — журнал

Append-only журнал проекту [[matviiv-design]]: що зроблено по сесіях, найновіше зверху. Хаб тримає лише поточний стан.

## [2026-10-29] Аудит, виправлення, SPEC.md

Джерело: [raw](../../../raw/projects/matviiv-design/2026-10-29-site-audit-and-fixes.md). Запити: «запусти сайт» →
«досліди баги і як можна оптимізувати» → «фіксани все» → «напиши спеки» → «зафіксуй всю роботу у wiki».

- Знайдено 12 пунктів: динамічний рендер без `setRequestLocale`, обрізана мітка Services (в обох мовах), deprecated
  middleware, a11y (aria-label, тап-цілі 8–16 px), Sentry з трасуванням 100 % у стартовому чанку, TTF-шрифт, без
  canonical/hreflang і `/about` у sitemap, next/image warning, шейдер під меню, ротатор у прихованій вкладці,
  плейсхолдери контенту, англійські заголовки в /uk.
- Виправлено все, крім контенту й контрасту декоративного «MY PRODUCT». Lighthouse mobile 70 → 100 (TBT 1 610 → 50 ms,
  LCP 1.8 → 0.8 s), a11y 91 → 96, стартовий JS 324 → 189 KB gzip, шрифт 136 KB TTF → 74 KB woff2; обидві сторінки SSG
  з `s-maxage=31536000`.
- Написано `~/matviiv.design/SPEC.md` (12 розділів, англійською). README репозиторію застарів.
- Зміни не закомічені (2026-10-29); у дереві чужі правки іншої сесії (35 файлів) — комітити по шляхах.
- Ризик: помилки поза React більше не йдуть у Sentry (повернути — `instrumentation-client.ts`).
- Огляд — [[2026-10-29-matviiv-design-audit]]; рішення — [[2026-10-29-site-static-lazy-sentry-woff2]].

## [2026-09-12] Стартовий стан і запуск SEO-конвеєра

Перенесено з хаба 2026-10-29 (стан на 2026-09-12). Джерела тоді: репозиторій `~/matviiv.design` (3 коміти: adaptive grid →
секції й hero з акцент-шейдером → шейдер на всю сторінку) і брейншторм-сесія 2026-09-12; raw-джерел, крім SEO-досьє у
`raw/projects/matviiv-design/seo/`, не було.

- Стек: Next.js 16 (App Router, Turbopack), React 19, TypeScript strict, Tailwind v4, next-intl (en/uk), GSAP + Lenis,
  next-themes, Sentry, Vercel Analytics, Storybook; зібрано на стартер-кіті `matviiv-starter-kit`.
- Секції головної: hero (ротатор), services, cases, product, insights, contact; about — плейсхолдер стартера. Insights є
  на головній, роуту блогу немає — майбутнє місце SEO-статей.
- Адаптивність — п'ять анкорних ширин 375 / 720 / 1024 / 1440 / 1920: усередині зони довжини масштабуються лінійно, на
  межах розкладка перескакує (`ADAPTIVE.md`, скіли `adaptive-design` і `dev-layout-grid`).
- Акцент-шейдер hero: фрактальний шум із domain warping, Bayer 4×4 дизеринг, низька роздільність і
  `image-rendering: pixelated`; з останнього коміту — тло на всю сторінку.
- Шрифти Helvetica Neue (display) + Pragmatica Next (body) ліцензійні, у репо Geist-плейсхолдери. Бюджет: Lighthouse 90+,
  LCP < 2.5 s, INP < 200 ms, CLS < 0.1. README «no WebGL» суперечить шейдеру.
- Запущено перший пробний прогін веб-дослідника по темі AI й адаптивності — досьє придатне, вирішено продовжувати:
  [[seo-content-pipeline]], [[ai-responsive-design]]. Правило: назви клієнтів у статтях — за замовчуванням ні, окремим дозволом.
- Наступні кроки тоді: Богдан відповідає на 5 питань інтерв'ю; чернетка англійською з фактів коду; агенти writer/editor;
  роут блогу — коли буде що переносити.
