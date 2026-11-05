# 2026-10-29 — аудит сайту matviiv.design, виправлення, SPEC.md

Дата: 2026-10-29. Контекст: сесія Claude Code (Fable 5.1), запущена з папки wiki; робота в `~/matviiv.design`.
Запити Богдана дослівно, по черзі: «запусти сайт matviiv design» → «досліди баги і як можна оптимізувати сайт» →
«фіксани все» → «напиши спеки до проекту» → «і зафіксуй всю роботу у wiki».
Записано Claude за підсумком сесії (Capture). Цифри — з Lighthouse і збірки, не з пам'яті.

## Стан репозиторію на старті

- `~/matviiv.design`, HEAD `150b7f2` «feat: run the accent shader behind the whole page» (усього 3 коміти).
- У робочому дереві вже були чужі незакомічені зміни іншої сесії: 35 файлів (анімації `src/animation/*`, dev-grid,
  dev-shader, `globals.css`, `constants.ts`, `messages/*.json`, `lenis-provider.tsx`, застейджене видалення
  `src/app/[locale]/loading.tsx`, новий `src/lib/menu-state.ts`). Аудит і правки зроблено поверх цього дерева, не поверх коміту.
- Dev-сервер: порти 3000–3002 зайняті (ddd agency, Alom, nagori) → запущено на http://localhost:3004.

## Аудит (знахідки)

Метод: читання коду, production-збірка `next build` + `next start` на 3005, Lighthouse mobile/desktop (headless, `npx lighthouse`),
прохід у Chrome (десктоп, меню, світла тема, /uk). Typecheck і lint чисті, консоль без помилок.

1. Сторінки не статичні: `/[locale]` і `/[locale]/about` у збірці dynamic, відповідь із `Cache-Control: no-store`.
   Причина — ніде не викликається `setRequestLocale`, тож next-intl читає локаль із запиту. На Vercel це функція на кожен
   візит, без CDN-кешу і без back/forward cache.
2. Мітка «scroll to view more» у Services (`left-[91.72%]`, `whitespace-nowrap`) виходила за правий край і зрізалась
   `overflow-hidden`. Думав, що лише українська; виявилось — в обох мовах («scroll to view mor»).
3. Deprecated `src/middleware.ts`: Next 16 хоче `proxy.ts`, попередження на кожен build і dev-старт.
4. Доступність (Lighthouse 91): aria-label перемикача мови «Switch language» не містить видимого «Eng» (голосове керування
   не знаходить); крапки ротатора 8–12 px і лінки рейки 16 px заввишки — замалі цілі для тапу.
5. Sentry наполовину: `tracesSampleRate: 1.0` на клієнті й сервері; `replaysSessionSampleRate` без `replayIntegration`
   (мертвий параметр, rrweb у бандлі немає). Клієнтський SDK ≈ 51 KB gzip (перевірено окремою esbuild-збіркою) сидить у
   найбільшому стартовому чанку.
6. next/image warning на чотири SVG меню-бару в Product (змінена height без width), на кожне завантаження.
7. Hydration mismatch у dev-лозі — від Grammarly (`data-gr-ext-installed` на body). Не баг сайту.
8. Плейсхолдери в production: кейси 3–9 («Nagori» двічі, «Case 04…09», усі `href="#"`), CV → `#`, Linkedin і Behance →
   головні сторінки мереж, пошта hello@ з TODO, у Contact «about / Projects / Services» і «Download» — `<p>`, не лінки,
   лічильники меню [5] і [10] зашиті.
9. В українській версії hero («Design Engineer», «Research / Design / Build»), заголовки секцій і контактів лишаються
   англійськими. Свідомо чи ні — невідомо.
10. SEO: `buildMetadata` без canonical і hreflang (en/uk); sitemap без `/about`.
11. Шрифт Pragmatica Next лежить як TTF 136 KB (87 KB по мережі).
12. Дрібне: шейдер малює кожен кадр під відкритим меню (opacity 0); таймер ротатора тикає у прихованій вкладці.

Продуктивність до правок (Lighthouse, `next start`): mobile Performance 70, LCP 1.8 s, TBT 1 610 ms, TTI 6.6 s, CLS 0;
desktop 100, LCP 0.3 s, TBT 30 ms, TTI 1.0 s. Стартовий JS 12 чанків, 324 KB gzip / 1 MB розпакованого; найбільший чанк
126 KB gzip (React DOM + Sentry) — 4.3 s CPU на емульованому мобільному; ще Sentry-чанк 18 KB і 13 KB поліфілів.
Добре й до правок: three.js (139 KB) лише при відкритті меню; 3D-лого 61 fps; шейдер 60 fps в idle, ~52 fps при скролі
з одним кадром 317 ms біля Product; картинки next/image 26–31 KB.

## Виправлення («фіксани все»)

Усе незакомічене в `~/matviiv.design` (2026-10-29). Файли:

- `src/app/[locale]/layout.tsx`, `page.tsx`, `about/page.tsx` — `setRequestLocale(locale)` на початку; about переведено на
  `getTranslations`; metadata через `buildMetadata(title, description, locale, path)`.
- `src/lib/metadata.ts` — `alternates.canonical` + `languages` (en, uk, x-default). `src/app/sitemap.ts` — шляхи `""` і
  `/about` × локалі з alternates, `lastModified` прибрано.
- `src/middleware.ts` → `src/proxy.ts` (вміст той самий).
- `src/components/sections/services.tsx` — мітка `right-[1.06%]` замість `left-[91.72%]`; перевірено в обох мовах.
- `src/components/layout/locale-switch.tsx` — aria-label починається з видимого тексту («Eng: …» / «Укр: …»).
- `src/components/sections/hero-rotator.tsx` — крапки: `<button class="-m-[9px] p-[9px]">` навколо внутрішнього span
  (ціль ≥ 24 px, видиме не зсунулось), floor розмірів `max(…, 8px / 6px)` і gap `max(1.1458vw, 20px)`; інтервал пропускає
  тик при `document.hidden`.
- `src/components/layout/side-rail.tsx` — лінки `-my-1.5 py-1.5`; крок колонки `max(30/1080·100vh, 26px)`.
- `src/components/sections/contact.tsx` — «Укр / Eng» одним flex-рядком з тап-зонами; позиції звірено з кадром у межах
  ~1 px на 1920.
- Sentry: `src/instrumentation-client.ts` видалено; новий `src/lib/report-error.ts` — error boundaries (`error.tsx`,
  `global-error.tsx`) динамічно імпортують `@sentry/nextjs` лише коли є помилка, `init` + `captureException`; сервер
  `tracesSampleRate` 1.0 → 0.1; у `next.config.ts` `bundleSizeOptimizations` (Turbopack їх ігнорує — лишено на випадок
  webpack-збірки, задокументовано в коментарі).
- Шрифт: `public/fonts/pragmatica-next_vf.ttf` (136 KB) → `PragmaticaNext.woff2` (74 KB, осі wdth 50–100 / wght 100–900,
  конвертація `python3 -m fontTools.ttLib.woff2 compress`, бо `woff2_compress` не встановлений); `src/lib/fonts.ts` оновлено.
- `src/components/sections/product.tsx` — чотири SVG `<Image>` → `<img>` з eslint-disable.
- `src/components/layout/accent-shader.tsx` — не малює при `document.hidden` або `data-menu-open` на `<html>`.

Пастки по дорозі:

- Sentry `bundleSizeOptimizations` під Turbopack не дали нічого (чанк лишився 126 KB з `browserTracingIntegration`) →
  ледаче завантаження SDK.
- Перша спроба тап-цілей через `after:` псевдоелемент не задовольняє axe (міряє rect елемента) → padding + від'ємний margin.
- Після `py-1` Lighthouse далі скаржився на рейку й Contact (floor 12 px дає 20 px) → `py-1.5`, крок рейки 26 px,
  Contact-пара flex. a11y 91 → 96.
- Chrome `resize_window` звітує успіх, а в'юпорт лишається 1890/1920 (браузер Arc) → мобільний layout перевірено лише
  емуляцією Lighthouse 412 px.
- esbuild не бачив `@sentry/nextjs` зі scratchpad → `NODE_PATH=~/matviiv.design/node_modules`.
- Prettier переставив два Tailwind-класи в contact.tsx; `prettier --check src/**` тепер чистий.

Результат після правок (Lighthouse mobile, `next start`, 2026-10-29): Performance 70 → 100, TBT 1 610 → 50 ms,
TTI 6.6 → 3.8 s, LCP 1.8 → 0.8 s, Accessibility 91 → 96 (лишився контраст декоративного «MY PRODUCT», accent на темному,
aria-hidden — дизайн-рішення, не чіпав), desktop 100. Стартовий JS 324 → 189 KB gzip (13 чанків). Обидві сторінки SSG,
`Cache-Control: s-maxage=31536000`. Typecheck, lint, prettier чисті.

Ризик, названий Богдану: помилки поза React (колбеки GSAP, WebGL) тепер не доходять до Sentry; повернути — відновити
`instrumentation-client.ts` (описано в коментарі `report-error.ts`).

## SPEC.md («напиши спеки до проекту»)

`~/matviiv.design/SPEC.md`, англійською, 296 рядків, prettier-formatted, 12 розділів: purpose and audience; stack; routes and
rendering; content model; design system (Figma frame ids, токени `globals.css`, масштабування за ADAPTIVE.md, тип);
page anatomy (shell z-order, header і side rail, шість секцій по порядку, меню); motion system; accessibility; performance
(бюджет стартера + виміряне 2026-10-29 + правила, що це тримають); monitoring, analytics, environment; open work (2026-10-29);
working conventions (husky + lint-staged: eslint --fix і prettier --write на `*.{ts,tsx}`).
Зафіксовано, що README застарів: «no WebGL», Geist-плейсхолдери для обох шрифтів, `middleware.ts`.

## Що лишилось Богдану (SPEC §11 і звіт)

- Контент: справжні кейси в `CASES` з лінками і прев'ю-відео; пошта, CV, LinkedIn / Behance / Dribbble / Pinterest; Contact —
  Company/Resources як лінки, Download; текст About; картки Insights і роут блогу (статті — з SEO-конвеєра у wiki);
  цілі «View last case»; лічильники меню.
- Питання: чи лишати англійські hero і заголовки в українській версії.
- Дизайн: ліцензійний Helvetica Neue замість Geist (`HelveticaNeue.woff2` — плейсхолдер); вузький layout (телефони зараз
  отримують масштабований кадр 1920, мітки мають floor, композиція десктопна).
- Запуск: домен; на Vercel `NEXT_PUBLIC_SITE_URL` (інакше og:image, sitemap, robots вкажуть на localhost), увімкнути
  Web Analytics і Speed Insights (локально їхні скрипти 503), Sentry DSN.
- Не вирішено: чи переносити три правила (статичний рендер через `setRequestLocale`, Sentry лише з error boundary, лише
  woff2) у стартер-кіт `matviiv-starter-kit`.

Стан на кінець сесії (2026-10-29): dev-сервер 3004 працює; тимчасовий prod-сервер 3005 зупинено; вкладки Chrome закрито;
зміни в `~/matviiv.design` не закомічені (комітити по шляхах, бо в дереві чужі правки).
