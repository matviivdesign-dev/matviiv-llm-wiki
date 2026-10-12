# module.build-next: 12 жовтня 2026, день — структура (пункт 5 етапу 2)

Сесія Claude Code `ce43a942` (продовження нічної). Богдан: «що далі?» після звіту про агента наживо; за його ж
«Після того як завершиш бери наступне в роботу» взято наступний пункт плану — структуру. Репозиторій
`~/module.build-next`, усе локально, без push.

## Що зроблено

- `packages/model/src/structure.ts` — чисті функції над документом, що повертають операції: `fitGroupOps` (рамки
  груп за дітьми, порожні зникають), `wrapOps` (група або дошка навколо: слот над верхнім учасником у його батьку —
  `prepare-create-group` / `prepare-create-artboard-from-selection` Penpot), `unwrapOps` (діти на місце групи, дошки
  теж, `layoutItem` знімається — `remove-group-changes` / `remove-frame-changes`), `duplicateOps` (кожна копія над
  оригіналом; верхні першими, бо позиції рахуються наперед), `reorderOps` (forward / backward повз невибраного сусіда,
  front / back зі збереженням порядку — `vertical-order-selected`), `copyPayload` / `parsePayload` / `pasteTarget` /
  `pasteOps` (`copy-selected`, `calculate-paste-position`), `frameAt`, `sortByZ`, `outermost`.
- `editor.ts`: усі зміни йдуть через `step()` — свій merge-ключ на крок, після застосування `refit` зачеплених
  предків тим самим ключем; `resize` групи масштабує піддерево; `setProps` для групи з x/y/w/h → `resize`;
  `group`, `frameAround`, `ungroup`, `duplicate` (пам'ять 10 с: оригінал, копія), `reorder`, `toggle`, `copy`,
  `paste`, `requestMeasure`.
- `Canvas.tsx`: клавіші (⌘G, ⇧G, ⇧⌘G, ⌥⌘G, ⌘D, ⌘C, ⌘X, ⌘↑ ⌘↓ ⌘] ⌘[ зі Shift, ⇧⌘H, ⇧⌘L, ⇧Enter), події
  `copy` / `cut` / `paste` на вікні (наш JSON → фігури; файли → картинки; текст → текстова фігура, виміряна рушієм
  у той самий крок через `requestMeasure`), позиція курсора в design-одиницях (`pointerRef`, скидається при виході з
  полотна), контекстне меню на `Menu`/`Item`/`Sep`, ⌘+клік усередині виділення бере лист.
- Тести: `structure.test.ts` 13 (разом 45 unit), `e2e/structure.mjs` 46 перевірок; `select` 28, `tools` 33,
  `text-props` 16 зелені після змін.

## Знайдене по дорозі

- `⌥⌘G` на macOS дає `e.key === "©"` — перевіряти `e.code === "KeyG"`; так само `]` зі Shift стає `}` →
  `e.code`.
- Синтетичний `ClipboardEvent("paste")` на `window` має `target === window` без `closest` — перевірка «набір у полі»
  тепер `e.target instanceof Element`.
- Перша версія тесту клікала «порожнє полотно» у (1200, 750) — це права панель; виділення не скидалось і половина
  перевірок каскадно падала. Порожнє місце в тестах — (1000, 760).
- `⌘C` + одразу `⌘V` у Playwright випереджали `navigator.clipboard.writeText` — між ними потрібна пауза (людина так
  швидко не натисне).
- Чи фірить Chrome подію `copy` без текстового виділення — не з'ясовано достеменно; тому ⌘C / ⌘X пишуть через
  Clipboard API з keydown (як Penpot), а слухачі `copy` / `cut` лишаються для меню Edit браузера.

## Відкладено

Перетягування рядків у шарах (порядок і батько), булеві операції, маски, ⌥N, віддзеркалення, вставка SVG, вставка між
серверами (ассети мали б їхати з даними, як у Penpot `::images`).

## Трансформації (той самий день, після структури)

- `packages/model/src/geometry.ts`: матриці `[a b c d e f]`, `rotationMatrix`, `multiply`, `invert`, `cornersOf`,
  `boundsOf`, `pointInNode`, `resizedBox` (дельта курсора в осі вузла, далекий бік або центр нерухомий, Shift —
  пропорції), `scaledBox`, `growAfter` (`next-grow-type`). У `structure.ts`: `rotateOps` (centre орбітою, transform =
  R·T, контури — точки; групи пропускаються й перераховуються), `scaleOps`, `shiftOps`, `alignOps`, `distributeOps`;
  `fitGroupOps` і `wrapOps` тепер за намальованими межами.
- Драйвер: `setTransform(id, m, rotation)` для превʼю повороту (`set_shape_transform`, `set_shape_rotation`).
- Канвас: `Drag.kind = "rotate"`, pivot і стартовий кут; `turnOf` (Shift 15° floor, ⌘ 45°); `previewTurn`;
  `restorePreview` перед фінальною операцією (інакше рушій лишається з превʼю для фігур, яких документ не змінює —
  оригінали під Alt, поворот на 0°); `dragBox` з Shift/Alt/цілими пікселями; ручки для будь-якої кількості;
  квадратики `handle.rot` 18 px зовні кутів із власним курсором; виділення малюється в `<g transform=rotate(...)>`,
  контури наведення й частин — полігонами кутів; `shapeHas`/`boundsRect` для повернутих.
- Тест показав дві пастки: Shift+натискання на виділеному знімало виділення (тепер знімає лише клік без руху), і
  ⇧⌘H перехоплював ⇧⌥⌘H (додано `!e.altKey`). Третю — плаваючу похибку origin при масштабуванні двох фігур —
  прибрано тим, що origin береться з ручки, а не обчислюється назад із рамки.
- Відкладено: прилипання й розумні напрямні (друга половина пункту), власна повернута рамка групи, віддзеркалення.
