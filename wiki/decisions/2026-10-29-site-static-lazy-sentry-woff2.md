---
type: decision
title: "Сайт: статичний рендер, Sentry лише з error boundary, шрифти woff2"
created: 2026-10-29
updated: 2026-10-29
status: active
sources:
  - raw/projects/matviiv-design/2026-10-29-site-audit-and-fixes.md
tags: [site, nextjs, performance]
---
# Сайт: статичний рендер, Sentry лише з error boundary, шрифти woff2

Рішення 2026-10-29 у [[matviiv-design]]. Ухвалив Claude під час «фіксани все»: Богдан затвердив аудит командою виправити
все, окремо ці три пункти не обговорював. Закріплено в `~/matviiv.design/SPEC.md` §9 як правила проекту. Чи стає це
правилом стартер-кіта — у [[waiting]].

## Що вирішено

1. Обидві локалі prerender: `setRequestLocale(locale)` у layout і кожній page; у layout немає читань із запиту.
2. Браузерний Sentry SDK не входить у стартове завантаження: `instrumentation-client.ts` немає, error boundaries
   підвантажують `@sentry/nextjs` динамічно і шлють помилку (`src/lib/report-error.ts`). Серверний sampling 0.1.
3. У `public/fonts` лише woff2; TTF/OTF не кладуться.

## Чому

- Без `setRequestLocale` next-intl робить кожен роут dynamic: `no-store`, функція на кожен візит на Vercel, без bfcache.
  Правка — три рядки, найбільший виграш за найменшу зміну.
- Sentry-клієнт з трасуванням ≈ 51 KB gzip сидів у найбільшому чанку (126 KB) і давав 4.3 s CPU на мобільному;
  `bundleSizeOptimizations` під Turbopack нічого не змінюють. Альтернативи: прибрати Sentry з клієнта зовсім (втрачаємо
  всі помилки) або лишити повний SDK (мобільний TBT 1.6 s). Обрано середнє.
- TTF 136 KB проти woff2 74 KB з тими самими осями; `woff2_compress` не встановлений, конвертовано через fontTools.

## Що очікується

- На Vercel сторінки з CDN-кешу, Lighthouse mobile тримається ≈ 100 (локально 70 → 100).
- Помилки React-дерева доходять у Sentry; помилки поза React (колбеки GSAP, WebGL) — ні. Якщо вони знадобляться,
  повернути `instrumentation-client.ts`.

## Як пішло

TBD — перевірити після деплою на Vercel: кеш-заголовки, Lighthouse, чи приходять помилки в Sentry.
