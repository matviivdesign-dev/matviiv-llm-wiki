# 2026-11-05 — Claude: виправлення за аудитом Codex (canvas)

Контекст: Богдан попросив «Досліди аудит кодексу та візьми в роботу» (05.11, вечір). Claude Code виправляв у власному
product checkout `~/module.build-next-release`, гілка `fix/canvas-audit` (локальна, не запушена). Гілка стоїть на
`feat/favorites` → `fix/ui-no-text-select` (`a04b24b`) → prod main `c36288a`. Codex-ів checkout
`/tmp/module-build-canvas-audit2-2026-11-05` не чіпався. Push / deploy — лише за командою Богдана.

Метод для кожного ID: тест із бажаною поведінкою → червоний на коді без виправлення (git stash) → зелений з ним;
контракт `architecture/features/*` оновлено, `npm run arch:check` OK, `npm run arch:docs`, eslint `--max-warnings 0`,
typecheck. e2e — на власному стенді Claude (Vite :5398, API :5380, своя БД `modulebuild_claude`).

## Стан по ID

| ID | Коміт | Причина | Тест (червоний → зелений) |
|---|---|---|---|
| 15, 16 | `e288fa3` | Канва показаної сторінки забирала чергу layout/bool усіх сторінок і рахувала їх двигуном без тих шарів (порожній path). Тепер кожна канва бере лише свою сторінку, інші рахує запасний двигун (`offpage.ts settleOffPage`) | e2e `canvas-derived.mjs` 15, 16 |
| 17 | `e288fa3` | Пізній результат (шрифт після наступного кроку) ставав окремим кроком. Новий `History.amend(key)` вливає його в крок-джерело | `history-amend.test.ts` (APP-AC6), `derived-steps.test.ts` (APP-AC7), e2e 17 |
| 18 | `e288fa3` | `forgetHistory()` не чистив черги вимірів | `derived-steps.test.ts` AUDIT-18 |
| 20 | `e288fa3` | Зовнішній bool рахувався до того, як двигун знав новий path внутрішнього: тепер від найглибшого, з `setShape` після кожного | e2e `canvas-derived.mjs` 20 |
| 23 | `d495f5b` | `seen` у `syncComponents` не давав повторно синхронізувати main, змінений пізніше в тому ж кроці; тепер раунди (до 8) | `component-sync-order.test.ts` (APP-AC8) |
| 06 | `6252086` | Виняток у кадрі лишав `loop` зайнятим, promise вічно pending. Тепер reject усім, loop звільняється; лічильник рендеру — у `finally` | `packages/canvas/src/render-loop-failure.test.ts` |
| 07 | `2266b7a` | `pointercancel` / втрачений capture / зміна сторінки не скасовували drag. `cancelGesture`: без drop, копії Alt-drag забираються через history tag | `gesture-cancel.test.ts` + e2e `canvas-gestures.mjs` (5 перевірок) |
| 11 | `fd4876a` | Після await (HEIC, розмір, SVG, 3D) вставка йшла на покинуту сторінку, selection отримував чужий ID. Перевірка renderer + residency після кожного await | e2e `canvas-place.mjs` |
| 13 | `6679b2f` | Off-page експорт не перевіряв, що оригінали завантажились. Тепер як `originals()`: failure або відсутній у двигуні fill → помилка | `offpage-originals.test.ts` |
| 01 | `5294a92` | «Готово» = картинка в кеші, тож preview 512 після провалу різкої копії не перезапитувався. Тепер готово = досягнуто потрібного edge | `image-budget.test.ts` AUDIT-IMAGE-QUALITY |
| 02 | `5294a92` | Облік копій жив у сторінці; після переходу копії старих сторінок лишались неврахованими. Тепер один облік на renderer | `image-budget.test.ts` AUDIT-IMAGE-BUDGET |
| 03 | `5294a92` | `shown()` не викликав eviction. Тепер після малювання | `image-budget.test.ts` AUDIT-IMAGE-BUDGET |
| 12 | `5294a92` | Quality map для одного fill вантажив інші fills форми як оригінали. Тепер карта обмежує завантаження | `assets-subset.test.ts` |
| 04 | `7d2a22c` | `shown()` віддавав картинку без фото як повну; слайди, компоненти й thumbnail файлу зберігали її. Тепер `complete` іде в render, неповна показується, але не зберігається | `image-shown.test.ts` |
| 05 | `7d2a22c` | Сцена змінилась під час завантаження → старий план. Тепер повторне планування (до 2 разів), інакше `complete: false`. Відхиляти не стали: SlidesTab не перемальовує `null`, мініатюри лишались би порожні під час редагування | `image-shown.test.ts` |
| 09 | `0bc55c2` | Picking перевіряв лише власний `locked`. Тепер і предків (клік, Cmd-клік, рамка) | e2e `canvas-picking.mjs` |
| 21 | `0bc55c2` | Prefilter за geometry box відкидав точку на stroke поза box. Box розширено на «виліт» stroke (½ центрального, весь зовнішній) | e2e `canvas-picking.mjs` |
| 22 | `0bc55c2` | Picking не враховував маску групи. Тепер шар у masked group вибирається лише в межах маски (перший шар групи) | e2e `canvas-picking.mjs` |
| 08, 10 | `795cbfd` | Уже проходили (`d28f657`); додано клік-регресії | e2e `canvas-picking.mjs` |

14, 19 — гіпотези, які Codex не підтвердив; не чіпались.

## Побічно знайдене

- `bac9a2e` (на `feat/favorites`): тест міграцій звіряв схему зі знімком 0022 і рахував 23 міграції — після 0023
  (favorites) він падав. Повний unit-прогін це показав; тепер 0023 і 24.
- `d75e4fa`: e2e `image-edit.mjs` «a picture that fails to load says so» падав і без змін Claude: тест блокував
  `/api/assets/<id>`, а маленька картинка тепер просить `?size=512`. Шаблон маршруту розширено.
- `285bede`: e2e `canvas-gestures` (перемикання сторінки посеред drag) зрідка падав по таймауту — приблизно раз на три
  прогони трьох тестів паралельно. Причина в продукті: сторінка, покинута посеред завантаження, скасовувала свої
  картинки й шрифти, а їхні пізні обробники все одно зменшували спільний лічильник `window.__mb.pending`, який нова
  сторінка щойно поставила в 2. Лічильник ішов у −1, нова сторінка не доходила до `onSettled` — заставка висіла до
  таймауту, мініатюра файлу не оновлювалась. Тепер лічильник зменшує лише показана сторінка. Детермінований тест:
  шрифт сторінки B тримається, повернення на A → було `pending: -1`, стало 0. Перемикання в тесті чекають нової
  сцени, а не старого нуля.
- `prototype.mjs` «After delay» один раз упав при трьох e2e паралельно; окремо проходить і з виправленнями, і без
  (таймінг під навантаженням, не регресія).

## Межі, що лишились

- 02: копії інших сторінок оцінюються як квадрат edge² (розмір їхніх fills невідомий на поточній сторінці) —
  консервативно, раніше витісняються.
- 22: маска-еліпс рахується за своїм box, не за кривою (позначено `shortcut:` у коді).
- 07: blur вікна посеред drag не скасовує жест (аудит згадував «відповідний blur»), pointercancel/capture/сторінка — так.
- 06: dispose/context loss і background tab окремо не перевірялись — лише виняток у кадрі.
- e2e для 09/11/21/22 і клієнтської частини 07 — у `packages/e2e/*.mjs`, їх не збирає vitest; у контракті вони
  записані в інваріантах, acceptance ID мають ті, що мають unit-тест.

## Перевірки

- На `795cbfd`: unit 189 файлів / 1169 тестів зелені; typecheck, eslint `--max-warnings 0`, `arch:check` OK
  (386 modules / 1614 edges / 0 exceptions / 45 features).
- e2e на стенді Claude, зелені: canvas-derived, canvas-gestures, canvas-place, canvas-picking, booleans, layout,
  layout-more, text-props, other-page-edits, render-offpage, page-switch, scrub-undo, components, transform, select,
  photo-instant, image-edit (15/15), slides; раніше в ході роботи також drag-drop, resize-cursor, gap-drag,
  hover-hits, layers-deep, layers-more, paths, slides-more, components-more, preview-mode, prototype-more,
  photo-retry, photo-zoom, image-zoom, heic-image.
- `285bede` (лічильник сторінки, змінено лише `Canvas.tsx` і e2e): typecheck, eslint, arch OK; новий випадок
  червоний (`pending: -1`) → зелений; тріо canvas-derived + canvas-gestures + canvas-place паралельно 8 разів
  поспіль — 8/8 зелені (до виправлення флейк ловився приблизно раз на три). Повний unit після `285bede` не
  повторювався.
