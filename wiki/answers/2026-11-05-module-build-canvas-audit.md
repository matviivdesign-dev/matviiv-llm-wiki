---
type: answer
title: "module.build аудит канвасу від Codex"
created: 2026-11-05
updated: 2026-11-05
sources:
  - raw/notes/2026-11-05-claude-canvas-audit-fixes.md
  - raw/notes/2026-11-05-codex-canvas-components-request.md
  - raw/projects/penpot-ai/2026-11-05-codex-canvas-components-audit.md
  - raw/projects/penpot-ai/2026-11-05-codex-canvas-continuation-verification.md
  - raw/projects/penpot-ai/2026-11-05-codex-canvas-audit-continuation.md
  - raw/notes/2026-11-05-codex-canvas-audit-handoff.md
  - raw/projects/penpot-ai/2026-11-05-module-build-canvas-audit.md
  - raw/projects/penpot-ai/2026-11-05-module-build-canvas-audit-verification.md
tags: [module-build, canvas, architecture, audit, performance]
---
# module.build аудит канвасу від Codex

**Автор: Codex. Передача Claude Code:** [[module-build-codex-canvas-audit]] — пакети, переносимі probes і критерії закриття.

**Поточний результат на `a04b24b`: 19 відкритих відтворених сценаріїв** — 11 з першого проходу й 8 нових.
Два первинні сценарії (08/10) тепер проходять. Деталі продовження нижче; статус перевірено локально 05.11.

**Оновлення 05.11, вечір:** Claude виправив усі 19 (і додав регресії 08/10) у локальній гілці `fix/canvas-audit`,
HEAD `285bede`; кожен ID — тест, червоний без виправлення й зелений з ним. Викочено на прод 2026-11-05 (main `285bede`).
Коміти по ID — у [[module-build-codex-canvas-audit#Стан виправлень (Claude, 05.11)]], причини й межі —
у [capture Claude](../../raw/notes/2026-11-05-claude-canvas-audit-fixes.md). Реєстр нижче — стан до виправлень.

Перший прохід: на **`d51d3a2`** відтворено **13 проблемних сценаріїв** у канвасі: п’ять у браузері та вісім у тестах
адаптерів із контрольованими залежностями. Найперше варто виправляти керування ресурсами, завершення
асинхронних операцій та скасування жестів. Підстав для повного переписування рендерера цей аудит не дає.
Проєкт — [[module-build]]. [Повні результати, код відтворень і SHA-256 джерел](../../raw/projects/penpot-ai/2026-11-05-module-build-canvas-audit.md).
[Уточнення перевірки](../../raw/projects/penpot-ai/2026-11-05-module-build-canvas-audit-verification.md).

Питання Богдана дослівно: «досліди глибино архітекстуру та баши канвасу module build найди всі моливі баги і що можн фіксанути та покращити».

## Третій прохід Codex: компоненти й вкладена геометрія

[Докази й portable probes](../../raw/projects/penpot-ai/2026-11-05-codex-canvas-components-audit.md), snapshot `a04b24b`, 05.11.
Нові **20–23** доповнюють попередні 15 відкритих сценаріїв. Сукупно — 21 підтверджений історичний випадок,
два вихідні сценарії вже проходять, **19 відкритих**. Попередні 15 у цьому проході не перезапускались.

| ID | Відтворено | Причина та напрям виправлення |
|---|---|---|
| **20 / P1 / B** | Leaf nested union: x100→200; inner path уже200, outer document/native path досі100. Свіжий native calculateBool повертає200 | Зовнішній boolean рахується до оновлення native inner shape. Обчислювати залежності знизу вгору або повторно планувати до узгодженого стану |
| **21 / P2 / B** | Pixel на centered stroke40px поза geometry box — червоний, але клік не вибирає path; клік по внутрішній частині stroke працює | Bounding prefilter відкидає точку до exact stroke test. Враховувати painted bounds і alignment |
| **22 / P2 / B** | Pixel поза50px маскою — background, але Meta-click вибирає200px content child | underPoint враховує clipping frames, але не maskedGroup. Застосувати effective mask coverage до picking |
| **23 / P2 / H** | Component A вкладено в main B, B має copy. Batch [rename B, recolor A] лишає nested copy червоною; зворотний порядок робить синьою. Redo зберігає помилку | syncComponents позначає B як seen до оновлення A всередині B й більше не синхронізує B. Потрібна dependency-safe propagation із cycle guard |

20 перевірено після двох flush, із native geometry та незалежним fresh calculateBool; це не лише проміжний кадр.
21/22 мають pixel controls реального Canvas. 23 використовує справжні Editor/EditSession/History без mocks;
browser component-menu flow і одночасні Yjs peers не перевірені. 08/10 не оголошуються знову зламаними:
їхні прості clipping/triangle cases пройшли, нові stroke/mask cases розширюють покриття.

Перевірки цього проходу: **95 tests / 6 files PASS**, включно з одним defect probe; Chromium — три відтворення,
0 pageerrors. Перший запуск APP-AC1 впав через external workspace symlinks; після локальних package links
незмінений тест і arch check проходять: **379 modules / 1602 edges / 0 exceptions / 45 features**.
Попередні 1437 edges були результатом іншого resolution coverage, не еволюції коду.

Виправлення продукту не виконувались. Claude отримує точні завдання й acceptance в [[module-build-codex-canvas-audit]].
Пріоритет: 15/20 — цілісність derived geometry, 23 — компонентні залежності, далі lifecycle/resources і picking.

## Другий прохід Codex: `a04b24b`, 05.11

[Нові докази, повні результати й код](../../raw/projects/penpot-ai/2026-11-05-codex-canvas-audit-continuation.md).
Новий pinned WASM: `34b5f5e6ba1f`, patch `f1b2fd25254d`. **589 tests /62 files PASS**, включно з 9 probes,
що стверджують неправильну поведінку; це не означає, що баги виправлені. Два Chromium runners —0 pageerrors.
`arch:check` знову PASS: 379 modules/1437 edges/0 exceptions/45 features. Production не перевірявся.

**Повторна перевірка:** 01–07, 09, 11–13 залишаються відтворюваними. Початкові clipping/path сценарії **08/10**
вже проходять після змін іншої сесії (`d28f657`); всі transforms/strokes/masks цим не сертифіковано.
Після другого проходу: 17 підтверджених сценаріїв за два проходи, 2 з них більше не відтворюються у вихідному випадку, 15 відкритих.
Номери 14 і 19 — відкинуті гіпотези, не дефекти.

| ID / пріоритет | Доказ і причина | Що має перевірити fix |
|---|---|---|
| **15 / P1 / B** | На активній A зміна дочірньої фігури boolean на B стирає `pathData` у документі. `Canvas.tsx: 994` забирає загальну чергу, бачить 0 дітей у scene A й записує порожній path через `editor.ts: 312` | Розрахунок у scene сторінки B або збережена черга B; path та export коректні до відвідування B, undo/redo працюють |
| **16 / P2 / B** | На B змінено `rowGap: 0→40`, але діти лишаються на y100/120, а pending reflow вже 0. `Canvas.tsx: 987` спершу забирає всі запити, потім відкидає неактивні | Page-scoped work не губиться; перевірити geometry/export до відкриття B і після нього |
| **17 / P2 / B** | Затримати font response, змінити текст на 60px, пересунути іншу фігуру. Після font completion2 user steps стають 3; Undo залишає 60px, але повертає text width31 | Geometry належить відповідній текстовій дії; interleaved edits і undo/redo не створюють окремого некоректного кроку |
| **18 / P2 / H** | Після changed restore і `forgetHistory()` історія порожня, проте `takeMeasure()` повертає старий `textstyle` key. `editor.ts: 1585` не очищає `measures` | Restore generation інвалідує pending measurements; нова post-restore дія лишається undoable |

**Межі:** 16 доводить втрату черги й застарілі stored positions, не вічно зламаний display після відкриття B.
18 доводить stale queue, не підтверджений production overwrite. SVG-пропуск bool без path у 15 випливає з
`export.ts: 414`, окремий browser export у цьому probe не виконувався.
Гіпотеза 19 про повернення переміщеного тексту на старе x після font arrival відкинута: model/native залишилися 300.

**Архітектурний висновок:** document-wide черги derived geometry не можна безумовно споживати Canvas однієї
сторінки. Потрібен власник `{document, page, revision, semantic edit}` і перевірка актуальності перед записом
результату. Так одночасно закриваються межі page routing, restore і Undo. Повного переписування Canvas це не вимагає.

**Оновлений порядок:** 15 разом із lifecycle-пакетом 06/07/11/13; далі resource01–03/12 та geometry16–18;
потім preview04/05 і lock09. Для 08/10 залишити регресії й розширити геометричну матрицю.
Пакети, acceptance criteria й архів 9 probes — [[module-build-codex-canvas-audit]].

Нижче збережено результати першого проходу `d51d3a2`; їхні 630 tests і performance-числа не є замірами `a04b24b`.

## Межі першого аудиту

Перевірено актуальний локальний committed snapshot із `~/module.build-next-release` в окремому
`/tmp/module-build-canvas-audit-2026-11-05`. Звичайний `~/module.build-next` відставав на 76 комітів;
старий Penpot-проєкт `~/module.build` не є предметом цього аудиту. Поточний production не перевірявся.

На момент першого проходу в релізному каталозі інша сесія змінювала `Canvas.tsx`: зокрема, точність вибору path і clipping.
Тому пункти 08 і 10 описують дефекти **закоміченої версії**; WIP містить спроби їх виправити,
цей перший прохід їх не перевіряв. Оновлений статус 08/10 див. вище. Всі чужі правки збережено. Реалізація продукту тут не змінювалася.

Перевірено React/TypeScript-оркестрацію, модель, scene projection, WASM ABI-адаптер, завантаження ресурсів,
експорт, preview, pointer lifecycle та page switching. Використано pinned WASM зі звіркою SHA-256.
Внутрішній Rust/Skia не перебудовували; Safari, Firefox, реальний GPU, production, багатокористувацьке
малювання та довгий memory soak потребують окремого проходу. Це не доказ відсутності інших багів.

## Як влаштований канвас

```mermaid
flowchart LR
  UI[UI та агент] --> E[Editor]
  E --> A[Application EditSession]
  A --> D[Document Yjs та History]
  D --> C[Canvas observer та rAF]
  C --> S[toScene та toShape]
  S --> R[TypeScript Renderer]
  R --> W[WASM Rust Skia]
  W --> G[WebGL2]
  C --> H[SVG overlays та JS hit testing]
  C --> I[Image residency та assets]
  I --> R
  R --> E
```

Останній зв’язок — обчислені layout/boolean/text geometry повертаються в модель через Editor.
Зображення мають три режими: інтерактивний LOD, preview через `shown()` та оригінали через `originals()`.
Для іншої сторінки `offpage.ts` створює окремий WASM engine. Саме різниця між цими шляхами породжує
частину дефектів: вони мають різні правила помилок, перевірки актуальності та очищення.

**Сильні сторони:** schema/model відділені від DOM/WASM; спільний EditSession для UI й агента;
оновлення документа групуються в animation frame; є lifetime cancellation для assets, окрема черга
decode, LOD і pin оригіналів для експорту. Архітектурна перевірка пройшла: **379 модулів,
1437 локальних зв’язків, 0 exact exceptions, 45 features**.

**Слабке місце:** життєвий цикл розподілений між великим `Canvas.tsx` (4298 рядків), Editor (1707),
Renderer (1418), глобальним registry `renderers.ts` і кількома чергами. Розмір сам по собі не баг;
проблема — різні власники кешів і різні умови «операція завершена».

## Реєстр дефектів

Позначення: **B** — реальний React Canvas/WASM у Chromium із синтетичними даними;
**H** — executable helper/adapter probe з контрольованими залежностями.
P1 — першочергове виправлення; P2 — наступний пакет. Це інженерний пріоритет, не оцінка частоти на production.
Шляхи й рядки нижче належать `d51d3a2`.

| ID | Пріоритет | Проблема і доказ | Де |
|---|---|---|---|
| 01 | P2 | **Фото лишається розмитим після тимчасової помилки.** Preview 512 px успішний, якісна копія падає. Через 10 хвилин і повторний update того самого view — жодної нової спроби. H. | `image-residency.ts: 85` |
| 02 | P1 | **Перехід між сторінками губить облік GPU-текстур.** Новий owner має порожній `resident`, старі textures залишаються. Native browser підтверджує кеш після switch; helper-модель шести сторінок утримує 384 MiB без eviction. H+B. | `image-residency.ts: 12, 205`, `Canvas.tsx: 788` |
| 03 | P1 | **Preview обходить спільний бюджет пам’яті.** Шість послідовних `shown()` із великими картинками утримують модельовані 384 MiB проти retention cap 256 MiB; eviction не викликається. H. | `image-residency.ts: 152` |
| 04 | P2 | **Preview успішний без завантажених фото.** Loader повертає `failed: 1`, але render callback викликається. SlidesTab може зберегти картинку без фото як актуальну за fingerprint. H; кешування підтверджено кодом. | `image-residency.ts: 166`, `SlidesTab.tsx: 108` |
| 05 | P2 | **Preview не перевіряє ревізію сцени.** Поки image load чекає, сцена замінена; старий callback усе одно викликається. H; це доведена race на контракті, не показаний пошкоджений PNG. | `image-residency.ts: 152` |
| 06 | P1 | **Виняток рендера назавжди підвішує render promise.** Ін’єкція throw із native render залишає promise pending, наступних кадрів немає, новий redraw повертає той самий promise. H. | `driver.ts: 451` |
| 07 | P1 | **Скасований drag усе одно комітить рух.** Після ін’єкції `pointercancel`, руху та release координата x змінюється зі 100 на 180. B. | `Canvas.tsx: 2272, 3333` |
| 08 | P2 | **Вибирається частина шару, якої не видно через clipping.** Дитина виходить за frame 100–200; Cmd-click на x=260 вибирає її за межами видимого frame. B. WIP іншої сесії вже торкається цього. | `Canvas.tsx: 1433` |
| 09 | P2 | **Lock предка не захищає дочірній шар від редагування.** Cmd-click заходить у locked frame, ArrowRight рухає дитину з x=120 до 121. B. Це блокування шару в редакторі, не серверні права. | `Canvas.tsx: 1427, 1440` |
| 10 | P2 | **Path вибирається в порожньому куті його bounding box.** Трикутник із вершинами (100, 100), (200, 100), (100, 200) вибирається в (190, 190). B. WIP містить path hit test. | `Canvas.tsx: 1443` |
| 11 | P1 | **Імпорт фото продовжується після переходу сторінки.** Відкладено native Image.onload; після switch вставка йде на стару сторінку, а selection поточної отримує ID чужої сторінки. B. | `Canvas.tsx: 2951, 3006, 3025` |
| 12 | P1 | **Частковий quality map несподівано завантажує інший fill в оригіналі.** Для shape з двома image fills запит preview одного 512 px також вантажить другий 4096 px без resize. H. | `assets.ts: 93, 96, 130` |
| 13 | P1 | **Експорт іншої сторінки мовчки приймає відсутні оригінали.** `loadImages` повертає failure, але `shapePixels` повертає зображення. Для поточної сторінки `originals()` таку ситуацію відхиляє. H. | `offpage.ts: 52` |

Файли без префікса лежать у `packages/app/src/workspace/`; `driver.ts` — у `packages/canvas/src/`.
Відтворення з точними assertions є в raw-джерелі; це перевірки наявності дефектів, а не acceptance tests виправлення.

## Що конкретно виправляти

### Ресурси та якість фото

Для **01** завершення плану повинно перевіряти досягнуту якість: фактичний resident edge проти потрібного,
з урахуванням розміру оригіналу. Самого `isImageCached()` недостатньо — кеш може містити тільки preview.
Невдале підвищення якості має повторюватись навіть при незмінному viewport.

Для **02–03** потрібен **один облік текстур на весь Renderer**, який переживає зміну page owner.
Інтерактивний view, thumbnail, Present і local insertion мають проходити через цей облік.
Можна зберігати теплий кеш між сторінками, але кожна копія повинна мати owner/reference, фактичний розмір
і правила eviction. Оригінали експорту — явно pin, після завершення повернення під загальний бюджет.
Перший мінімальний захист — прибрати некеровані textures на page change і застосувати budget після `shown()`;
довгостроковий варіант — спільний bounded cache без зайвого перезавантаження.

Для **12** відокремити список дозволених asset IDs від quality map: якщо виклик є subset-запитом,
loader не має тлумачити відсутній ID як «завантаж оригінал». Зараз preview first pass фільтрує shapes,
а loader обходить **всі fills** цих shapes. Додати regression із великим і малим fill в одному shape,
не тільки тест «один shape — одне фото».

Загальний GPU budget повинен спиратися на облік власних allocations; вільну VRAM портативно запитати не можна.
Це відповідає [рекомендаціям WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices#budget_vram_conservatively).
Модельовані 384 MiB вище не включають Skia tiles, framebuffer, decode buffers і не є заміром RSS.

### Єдиний контракт експорту і preview

Для **04–05, 13** запровадити спільний шлях: зафіксувати document/page/scene revision → завантажити потрібні
ресурси → перевірити успіх і наявність → повторно перевірити revision → render → перевірити результат
перед публікацією чи кешуванням. Зберегти відмінність якості preview/original, але однакові правила помилок.
Якщо preview навмисно допускає placeholder, результат має позначати incomplete і не отримувати фінальний fingerprint.

Для **06** `renderUntilFull()` має відхиляти promise і скидати `loop` при будь-якому винятку в rAF callback.
Всі очікувачі повинні завершитись помилкою; після цього можна показати recovery UI або перевідкрити engine.
Лічильники на кшталт `rendering.current` звільняти в `finally`. Окремо перевірити dispose/context loss і
очікування кадрів у background tab — поточний тест доводить лише шлях native exception.

### Жести, вибір і асинхронний імпорт

Для **07** виділити спільний `cancelGesture`: прибрати modifiers, preview, guides, capture і provisional copies
без фінального commit. Викликати при `pointercancel`, неочікуваному `lostpointercapture`, page change,
unmount і відповідному blur. Нормальний `pointerup` має окремо завершувати commit.
[Специфікація Pointer Events](https://www.w3.org/TR/pointerevents3/#the-pointercancel-event) визначає cancellation
як припинення потоку; очікувати після нього звичайного pointerup недостатньо.

Для **08–10** об’єднати правила hit testing: effective hidden/locked від предків, clipping і masks,
геометрія path/fill/stroke у правильній системі координат. Перевірити rotated/skewed paths, stroke alignment,
fill rule та прозорі fills. WIP іншої сесії треба доповнити цими регресіями, а не дублювати його другим patch.

Для **11** зафіксувати owner `{document, pageId, renderer, generation}` на старті імпорту і перевіряти
після **кожного await** перед записом у модель, selection, upload та local residency. Скасована операція
не повинна використовувати новий `imagesRef.current` зі старим layer ID. Аналогічно пройти SVG/HEIC/clipboard.

## Продуктивність

Синтетичний Chromium probe викликав реальний pointermove handler у порожньому місці: 20 вимірювань
після двох прогрівів, без selection. Виміряно синхронний JS, не повний кадр і не FPS користувача.

| Документ | Середній handler | Максимум |
|---|---:|---:|
| 1000 плоских фігур | 0, 065 мс | 0, 200 мс |
| 5000 плоских фігур | 0, 200 мс | 0, 300 мс |
| 5000 фігур під 100 групами | 5, 855 мс | 6, 300 мс |

`underPoint()` обходить усі shapes і для кожного будує ancestors через `hiddenDeep`; `selectedAt()` може
повторювати ці обходи. Вкладеність істотно дорожча за плоский документ. Спершу кешувати effective flags
і transformed bounds на scene revision, потім додавати просторовий індекс кандидатів і точний geometry test.
Перед зміною — regression для parent move, clipping, reparent та приховування предка. Обіцяти 60 FPS із цих чисел не можна.

Окремі наступні вимірювання: масове завантаження реальних фото, drag/resize зі selection, text/font reflow,
контекст WebGL після тривалої роботи, original export peak і overhead `preserveDrawingBuffer` та PostHog recording.
Останні два налаштування вже існують; їхню ціну цей аудит не вимірював.

## Архітектурні поліпшення

1. Відділити від React компонента контролери жесту, scene synchronization і media jobs. React показує UI,
   контролер має явні переходи start/update/commit/cancel та перевірку generation.
2. Звести `refresh/shown/originals/offPage/local` до спільного менеджера ресурсів з різними політиками якості.
3. Замість окремих global getter/waiter використовувати session handle з document/page/revision/disposed.
   Асинхронний callback повинен працювати зі своїм handle, а не з довільним «поточним» renderer.
4. Додати behavioral checks до архітектурних контрактів. Зараз feature contract обіцяє **64 MiB**,
   код планує **128 MiB**, retention допускає **256 MiB**, а `arch:check` проходить.
5. Додати тести матриці станів: switch/unmount/cancel/error × loading/rendering/drag/export;
   multi-fill, nested locked/clipped, preview success плюс original failure. Сьогодні основні helper-тести
   можуть проходити без цих перетинів.

## Порядок роботи і перевірки

**Пакет 1:** 06, 07, 11, 13 — зависання, небажані зміни документа, lifecycle та неповний експорт.
**Пакет 2:** 01–03, 12 — якість фото, точний набір ресурсів і єдиний memory accounting.
**Пакет 3:** 04–05, 08–10 — достовірність preview і точний вибір; узгодити з наявним hover WIP.
**Пакет 4:** виміряне прискорення hit testing і поділ Canvas на контролери після regression coverage.

Підсумок перевірок на 05.11: **630 tests / 73 files PASS** у двох цільових запусках
(55 наявних canvas/resource tests + 8 audit probes + 567 model/application/schema/editor tests).
Browser harness відтворив п’ять UI-сценаріїв і native texture retention; JS pageerrors — 0.
Окрема підозра про старий path після очищення `pathData` **не підтвердилась**: WASM повернув порожню геометрію.
Архітектурний check — PASS. Це не повна тестова батарея продукту й не сертифікація релізу.

Звіт і відтворення збережено локально. Виправлення продукту, push, PR і deployment у цьому дослідженні не виконувались.
