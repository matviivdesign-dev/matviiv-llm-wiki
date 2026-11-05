---
type: answer
title: "Аудит сайту matviiv.design: баги, оптимізація, результат правок"
created: 2026-10-29
updated: 2026-10-29
sources:
  - raw/projects/matviiv-design/2026-10-29-site-audit-and-fixes.md
tags: [site, nextjs, performance]
---
# Аудит сайту matviiv.design: баги, оптимізація, результат правок

Питання Богдана дослівно: «досліди баги і як можна оптимізувати сайт», далі «фіксани все». Зібрано з коду
`~/matviiv.design` (робоче дерево 2026-10-29 з чужими незакоміченими правками), production-збірки, Lighthouse
mobile/desktop і проходу в Chrome. Деталі по файлах —
[raw](../../raw/projects/matviiv-design/2026-10-29-site-audit-and-fixes.md); проект — [[matviiv-design]].

## Знахідки

| # | Що | Наслідок | Виправлено 2026-10-29 |
|---|---|---|---|
| 1 | Немає `setRequestLocale` | обидва роути dynamic, `no-store`, без CDN-кешу і bfcache | так: layout, page, about |
| 2 | Sentry-клієнт у стартовому чанку, трасування 100 % | чанк 126 KB, 4.3 s CPU на мобільному; replay-параметр мертвий | так: SDK лише з error boundary, сервер 0.1 |
| 3 | Pragmatica Next як TTF 136 KB | зайвий трафік | так: woff2 74 KB |
| 4 | Мітка «scroll to view more» обрізана | в обох мовах («scroll to view mor») | так: прив'язано до правого краю |
| 5 | a11y 91: aria-label без видимого тексту, тап-цілі 8–16 px | голосове керування, пальці | так: 96; лишився контраст декоративного «MY PRODUCT» |
| 6 | Без canonical/hreflang, sitemap без `/about` | SEO | так |
| 7 | `middleware.ts` deprecated у Next 16 | попередження на кожен build | так: `proxy.ts` |
| 8 | next/image warning на SVG у Product; шейдер малює під меню; ротатор у прихованій вкладці | шум у лозі, зайвий GPU/CPU | так |
| 9 | Плейсхолдери: кейси 3–9, соцлінки, hello@, Contact `<p>`, лічильники меню | потрапляють у production | ні — контент Богдана |
| 10 | Hero й заголовки в /uk англійською | свідомо чи ні — невідомо | ні — питання в [[waiting]] |

Hydration mismatch у dev-лозі — від Grammarly, не баг сайту.

## Цифри (Lighthouse mobile, `next start`, 2026-10-29)

| Метрика | До | Після |
|---|---|---|
| Performance | 70 | 100 |
| Total Blocking Time | 1 610 ms | 50 ms |
| Time to Interactive | 6.6 s | 3.8 s |
| LCP | 1.8 s | 0.8 s |
| Accessibility | 91 | 96 |
| Стартовий JS (gzip) | 324 KB | 189 KB |

Desktop 100 до і після. Сторінки SSG, `Cache-Control: s-maxage=31536000`. three.js (139 KB) і до правок вантажився лише
з меню.

## Що лишилось Богдану

Контент і лінки, англійські заголовки в /uk, Helvetica Neue, вузький layout, Vercel env + аналітика, коміт правок — з
датами у [[waiting]]; повний список у `~/matviiv.design/SPEC.md` §11.

Ризик: помилки поза React (GSAP, WebGL) тепер не доходять у Sentry — [[2026-10-29-site-static-lazy-sentry-woff2]].
Мобільний layout перевірено лише емуляцією Lighthouse (412 px), не в живому браузері; цифри зняті локально, на Vercel
TTFB і кеш інші.
