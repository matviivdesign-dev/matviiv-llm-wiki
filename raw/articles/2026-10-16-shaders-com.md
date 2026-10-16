# shaders.com — як працює платформа (розбір коду й документації, 2026-10-16)

Контекст: Богдан у сесії wiki 2026-10-16 попросив «можеш в рамках module build дослідити як працює платформа
https://shaders.com/design-editor/5492a72f-b4b3-412d-bc55-aa602b4899c6». Посилання веде на конкретний проект у
редакторі; без входу сервер відповідає 302 на `/` (Clerk: `x-clerk-auth-status: signed-out`), тож сам цей проект
Claude не бачив. Розширення Claude in Chrome у сесії не було підключене. Усе нижче — з публічних джерел:

- `https://shaders.com/llms.txt` (9 430 байт), сторінки `/docs/guide/*` з `Accept: text/markdown`, `/license`;
- npm `shaders` 4.0.4 (MIT, 2026-10-09) і репозиторій `github.com/shader-effects-inc/shaders` (MIT, створено
  2026-09-29, 4 949 зірок на 2026-10-16, останній реліз `81fd4ec` v4.0.4 від 2026-10-09);
- мініфікований фронтенд shaders.com: вхід `/_nuxt/7cVyfpow.js` (3 777 633 байти), чанк маршруту
  `/design-editor/:id` `Cfe3y-GU.js`, редактор `DokULIP2.js` (537 619 байт) і граф його імпортів — 340 файлів, 13 МБ.
  Source maps не віддаються (`.js.map` → 404).

## Що це за продукт

Дві частини (так пише сам `llms.txt` і README):

1. **Відкрита бібліотека** `shaders` — «200 WebGPU shader components» для Vue, React, Svelte, Solid і чистого JS.
   Ліцензія MIT на рушій, усі компоненти, обгортки фреймворків, CLI. Залежність одна — `typegpu` 0.12.3.
   Пакет на npm: 3 662 файли, 29,5 МБ розпаковано. Мейнтейнер на npm — `marchantweb`; власник — Shader Effects, Inc.
2. **Платформа shaders.com** — дизайн-редактор на нескінченному полотні, проекти, історія версій, CLI-синхронізація,
   MCP-сервер, Framer-плагін і платна бібліотека пресетів (Pro: «1,000+ production-ready presets», «55+ website
   sections», HD-відео без водяного знака, необмежена історія версій).

Категорії компонентів (з `llms.txt`): Blurs 9, Shapes 16, Stylize 31, Textures 55, Transitions 13, Distortions 22,
Interactive 16, Adjustments 14, Shape Effects 23 (Glass, LiquidMetal, Chrome, Neon…), Utilities 1 (Group).

## Модель даних — одне JSON-дерево

Сцена — це дерево компонентів, однакове для коду, редактора, MCP і CLI:

```json
{ "components": [ { "type": "ComponentName", "id": "id17ab8e4g5", "props": {}, "children": [] } ] }
```

- `<Shader>` — полотно; діти — шари, «evaluated top to bottom and blended on the GPU».
- `requiresChild: true` — фільтр/ефект, обробляє те, що вкладено в нього; `false` — генератор, малює сам.
- Спільні пропи всіх компонентів: `blendMode`, `opacity`, `visible`, `maskSource`, `maskType`, `transform`
  (offsetX, offsetY, rotation, scale, anchorX, anchorY, edges), `boundingBox`, `absolute`. `Group` ще має `flow`
  (стовпчик/рядок, як flex).
- Маска — «like CSS `mask-image`», за альфою або яскравістю іншого шару (`maskSource` = `id` того шару).
  Blend mode — «like CSS `mix-blend-mode`».
- Трансформи в % або px, з точкою прив'язки, щоб шар тримався на місці при зміні розміру полотна.

### Динамічні пропи (`/docs/guide/dynamic-props`)

Замість числа в проп кладеться об'єкт з `type`:

- `auto-animate` — `mode: ping-pong | loop`, `outputMin`, `outputMax`, `speed` (циклів за секунду, мінус — назад),
  `easing: sine | linear | quad | expo | bounce` (лише ping-pong).
- `mouse-position` — для пропів `{x, y}`: `x/y: 'mouse' | число`, `invertX/Y`, `smoothing` 0–1 (запізнення),
  `momentum` 0–1 (пружина з перельотом), `reach` (наскільки далеко від `originX/Y`).
- `mouse` — одна вісь курсора → число: `axis`, `outputMin/Max`, `curve` −1…+1, `smoothing`, `momentum`.
- `map` — число з того, що малює **інший шар**: `source` (його `id`), `channel: alpha | luminance`,
  `inputMin/Max` → `outputMin/Max`. Читається попіксельно, тож проп змінюється по полотну (DotGrid і Grid читають раз
  на клітинку).

Окремо є компонент `KeyFrames` (категорія Stylize) і в редакторі — запис відео.

### Свої компоненти

`defineShader` з `shaders/std`: назва, пропи з `default` і `transform` (`transformColor`, `transformPosition`…),
і `paint` — або з примітивів std (fields, palettes, light, materials, noise, shapes, warps, filters, simulations;
позначено «experimental»), або сирий WGSL («stable»). Монтується через `<CustomShader src={…}>` без плагіна збірки.

## Редактор shaders.com (з коду фронтенду)

Стек: Nuxt (Vue 3) на Vercel, авторизація Clerk, база й файли Supabase (клієнт `supabase-js` 2.110.0 з токеном
Clerk; бакет `user-uploaded-images`), аналітика PostHog, UI на Reka UI (порт Radix для Vue), Font Awesome, Tailwind.

Компоненти редактора (імена з `__name`): `DesignEditor`, `InfiniteCanvas`, `CanvasTile`, `ComponentPicker`,
`PropertyEditor` з окремим UI під кожен тип пропа (`NumberProp`, `RangeProp`, `RangeMapProp` — для динамічних,
`PositionProp`, `ColorProp`, `GradientStopsProp`, `ShapeProp`, `Shape3DProp`, `ImageProp`, `VideoProp`, `TextProp`,
`FontFamilyProp`, `MaskProp`, `LayerProp`, `ListProp`, `OriginGridProp`, `ColorSpaceProp`), секції `Transform`,
`Layout`, `Text`, `Appearance`, оверлеї на полотні (`PositionOverlay`, `BoundingBoxOverlay`, `RotationGizmoOverlay`,
`InlineTextEditor`), `FrameSizeControl`, `ColorSpaceSelector`, `ToneMappingSelector`, `RecordingDialog`,
`MediaGalleryTab`, `VersionHistoryDialog`, `ProjectHistoryDialog`, `TrashDialog`, `ExportCodeDialog`,
`ProUpgradeDialog`.

Документація редактора — відеоуроки з коротким описом (`quick-tour-of-the-design-editor`, `intro-to-the-interface`,
`composing-your-first-shader-effect`, `dynamic-prop-mapping`, `masking-and-blending`,
`custom-media-and-transformations`, `exploring-shape-effects`). Ключові тези звідти: «If you've used Figma, the layout
will look familiar»; на полотні кілька варіацій поруч, перевірка на різних розмірах екрана, адаптивні версії під
desktop і mobile; експорт картинки, відео або коду; поділитися проектом.

### Полотно

- **Тайл** = один шейдер (пресет) на полотні з `x`, `y`, `title`, `locked`, розміром кадру (`preset.width/height`,
  за замовчуванням 1920 × 1080). Це DOM-блок, який рухається CSS-трансформацією `translate(panX + x·zoom, …)` і
  масштабом `width·zoom`; усередині — справжній `<canvas>` з WebGPU.
- Рендерер тайла — `PresetRenderer`: рекурсивно перетворює JSON-дерево на Vue-компоненти бібліотеки (`<Shader>` →
  діти). Тобто **редактор малює тими самими відкритими компонентами, що потрапляють в експорт**.
- `InfiniteCanvas` → `CanvasTile` → `PresetRenderer` прокидають проп `gpu` до `Shader`, але сам `DesignEditor`
  на 2026-10-16 його не передає; чи ділять тайли один GPU-пристрій, вирішує бібліотека (див. розділ про рушій).
- Економія: після того як зум «осів» (debounce 220 мс) рендерер отримує `setResolutionScale(min(zoom, 1))`;
  неактивним тайлам ставиться ліміт кадрів за шириною на екрані: ≥ 480 px — без ліміту, ≥ 200 — 30 fps, ≥ 96 — 15,
  менше — 10. Активний або виділений тайл — без ліміту.
- Напрямні й відстані між тайлами (`guides`, `spacingGuides`, `shiftGuide`), рамка виділення (marquee), кілька
  виділених, перетягування з Shift по осі, пробіл — панорама, Ctrl/⌘+колесо — зум до курсора.
- Меню тайла: rename, duplicate, delete, lock, version history, copy preview link, copy shader id, copy image,
  export image / video / code.

### Шари, буфер обміну, undo

- Дерево шарів з drag-and-drop (`reorder-above`, `reorder-below`, `make-child`), згортання, блокування, приховування.
- Копіювання шарів кладе в буфер JSON `{ components: [...] }`; вставка розбирає такий JSON і дає нові `id`.
- Правки дерева — через повну копію (`JSON.parse(JSON.stringify(...))`), undo/redo на рівні редактора.
- Збереження шейдера — цілим документом: `PATCH /api/shaders/:id` з `definition` (усе JSON-дерево) і мініатюрою
  (знімок JPEG у бакет `shader-thumbnails`); після збереження створюється версія; при помилці — повтор через 5 с.
  Розкладка тайлів проекту — окремий `PATCH /api/projects/:id` з затримкою 800 мс. Положення й зум полотна
  запам'ятовуються з debounce 400 мс. Спільного редагування в реальному часі в коді не видно (Supabase Realtime є
  в бандлі як частина `supabase-js`, викликів `channel()` редактор не робить).

### Медіа і SVG → SDF

- Картинки (jpg/png/svg/webp) і відео (mp4/webm, з прев'ю-кадром) вантажаться в Supabase Storage, запис —
  `POST /api/user/media`.
- SVG для шейдерів форми перетворюється на **поле відстаней (SDF) у браузері**: SVG малюється на 2D-canvas 2048 × 2048
  з відступом 5 %, з альфи рахується точне евклідове перетворення відстані (алгоритм Felzenszwalb, окремо всередині й
  ззовні), результат двічі зменшується вдвічі (до 512 × 512) і зберігається як `Uint16` у файл `*_sdf.bin`
  (до 5 МБ на SVG). Glass, LiquidMetal, Neon тощо потім працюють з будь-якою формою однаково.

### Запис відео

Окремий чанк з бібліотекою Mediabunny і WebCodecs (`VideoEncoder`), кодеки avc1 (H.264), av01 (AV1), формати
`video/mp4` і `video/webm`; кадри рендеряться синтетично (`renderSyntheticFrame`, `captureFrameBitmap`,
`beginRecordingResolution`), тобто запис не залежить від реального fps.

### Експорт коду

Генератор шаблонних рядків із JSON-дерева в код фреймворку (React, Vue, Svelte, Solid, JS); пропи зі значенням за
замовчуванням не пишуться; `colorSpace` за замовчуванням `p3-linear`, `toneMapping` — `linear`.

### API (з фронтенду)

`/api/projects/*` (create, history, history/:id/restore, trash, from-shader), `/api/shaders/*` (create, versions,
versions/create, versions/:id/duplicate, restore, preview-token, duplicate), `/api/user/*` (media, projects, shaders,
pro-status, change-plan, bootstrap-account), `/api/collections/*`, `/api/fonts/google`, `/api/checkout`,
`/api/billing-portal`. Тобто: проект містить тайли, тайл посилається на шейдер, у шейдера є версії, у проекту — своя
історія.

## Умови (`/license`, Shader Effects License Agreement v2.0 від 2026-10-06)

- Рушій, компоненти, обгортки, CLI — MIT; «Where this Agreement and the MIT License could be read to conflict
  regarding the Software, the MIT License controls».
- «The design editor and code export are available to every account at no charge». Розбіжність: `llms.txt` на
  2026-10-16 досі пише, що Pro «unlocks … code export from a powerful visual design editor».
- Пресети, колекції й секції — не MIT, а ліцензований контент. Заборонено, серед іншого, «Offer Content through a
  marketplace, template store, preset library, or a competing design tool or service».
- Торгові марки «Shaders», «Shader Effects» MIT не дає.
- Телеметрія бібліотеки: 1–5 % сесій, метрики продуктивності, домен без шляху, браузер, тип пристрою, рендерер;
  вимикається пропом `disableTelemetry` на `Shader`, поважає Do Not Track.

## Рушій бібліотеки (репозиторій, `81fd4ec`; розбір агента-дослідника, ключові місця Claude звірив сам)

Шляхи нижче — від `packages/core/src/`.

### Розмір

200 тек компонентів, 26,7 тис. рядків (медіана 92 рядки на компонент). Рушій ≈ 64 тис. рядків: `gpu/*.ts` 9,7 тис.
(`index.ts` 3 425, `composer.ts` 1 738), kit 22,6 тис., std 21,5 тис., scaffolds 5 тис. Тести — 38 тис. рядків,
без GPU: дерево → `composeNodeTree` → WGSL → снапшот (198 тестів `shader-*`); піксельних тестів немає.

### Як дерево стає картинкою

- Обхід дерева будує маленьке дерево виразів (Expr IR, `gpu/contract.ts`), з якого складається **один WGSL-шейдер на
  прохід**. Генератори, попіксельні фільтри, режими накладання й маски вбудовуються в один шейдер; накладання
  — вкладені виклики `blendModes[mode](base, overlay, opacity)` (`gpu/composer.ts`).
- Окремий прохід у текстуру (`rgba16float`) з'являється лише там, де він потрібен: розмиття та інші фільтри, яким
  потрібні сусідні пікселі; трансформ шару; bounding box групи; маска крізь спотворення; шар-джерело для `map`.
  Обчислювальні кроки (blur, симуляції, SDF) йдуть перед проходами.
- Спотворення без маски/прозорості/трансформу складаються аналітично в одне перетворення UV — без текстури й без
  втрати роздільності.
- Фільтр без дітей діє як коригувальний шар на все, що під ним; фільтр з дітьми — лише на них.
- Маска: шар-джерело за `id`, множення альфи на альфу або яскравість джерела, з інверсією; цикли масок ловляться.
- Наприкінці: тонмапінг → лінійний у sRGB → premultiplied alpha.
- TypeGPU 0.12.3 несе на собі все: JS-функції з `'use gpu'` перетворюються на WGSL під час збірки
  (`unplugin-typegpu`), він же зшиває функції, розкладає uniforms, створює пайплайни. Без нього довелося б писати
  свій реєстр WGSL-функцій і лінкер. У коді є обходи обмежень TypeGPU до 1.0.

### Зміни пропів і перекомпіляція

- Один упакований uniform-буфер на композицію, зміни зливаються одним патчем на кадр.
- Кожен проп — або uniform (повзунок не перекомпільовує), або `compileTime`, або `compileTimeWhen` (напр. «перетнув 0»).
- Перекомпіляцію дають структурні зміни: додати/видалити/переставити шар, змінити blend mode чи маску, сховати шар,
  прозорість 0 ↔ не 0, трансформ ↔ значення за замовчуванням. Кеш на 4 композиції (LRU) з «swap-when-ready»: старий
  шейдер малює, доки новий не намалював перший кадр, тож без блимання.
- Час: спільний `time` плюс власний годинник шару (`dt × speed`, speed 0 — пауза). Для експорту відео —
  покадровий детермінований `renderFrame({deltaSeconds})`.
- `map` читає текстуру шару-джерела на GPU; `mouse`, `mouse-position`, `auto-animate` рахуються на CPU щокадру
  (пружина в `gpu/frame.ts`) і пишуться в uniform.
- `KeyFrames` — це **ефект «трекер руху»** («a real MOTION TRACKER», `shaders/KeyFrames/index.ts`), а не таймлайн.
  Таймлайна немає ні в бібліотеці, ні серед компонентів редактора; «drive props from … a timeline» у README —
  неточність (таймлайн можна зробити ще одним типом driver).

### Підтримка браузерів

- **Лише WebGPU**: «There are no WebGL paths» (`gpu/index.ts`). Без WebGPU полотно лишається прозорим і мовчить;
  причини типізовані (unsupported, no-adapter, no-device, device-lost, out-of-memory, limit-exceeded…), є
  `isWebGPUSupported()` / `getWebGPUSupport()` і `setOnUnavailable` — заглушку господар малює сам.
- Відео — через `importExternalTexture`, лише Chromium; HTMLInCanvas — лише Chrome Canary з прапорцем.
- Втрата пристрою: не більше 3 перебудов за 60 с.

### Продуктивність

- **Один GPUDevice на сторінку** за замовчуванням (`gpu/root.ts`: «every renderer on the page shares ONE
  lazily-created GPUDevice»), щоб кеш скомпільованих пайплайнів жив між компонентами і маршрутами; окремий context
  на кожен canvas. Кожен `<Shader>` має свій рендерер, uniforms і пайплайни.
- DPR ≤ 2 (на мобільних ≤ 1,5), буфер обмежений розміром вікна й `maxTextureDimension2D`.
- Цикл `requestAnimationFrame` до 60 fps; поза екраном — 1 fps (IntersectionObserver з полем 128 px).
- **Нерухома сцена теж малюється до 60 fps**: `shouldAnimate` завжди true, поки господар не зупинить цикл.
- `setResolutionScale`, `setFrameRateCap` — саме їх редактор shaders.com використовує для маленьких тайлів.

### Медіа

ImageTexture (CORS → `createImageBitmap`), VideoTexture (без копіювання, Chromium), WebcamTexture, Text (Canvas 2D
у 3× DPR, шрифти з Google Fonts), SVG-форми — **лише завантаження** готового SDF `.bin` 512² (`gpu/kit/sdf.ts`);
генератора SDF у репозиторії немає (він у редакторі й MCP, див. вище).

### API для вбудовування

- `createShader(canvas, preset, options)` → `{update(id, props), resize, pause, resume, destroy, getFailureReason}`;
  опції `disableTelemetry`, `gpu`, `observeElement`, `colorSpace`, `toneMapping`. Додати/видалити вузол — немає.
- `createRendererFromJSON` — ручне керування (`initialize`, `renderFrame`, `updatePreset`, `dispose`);
  `updatePreset` перереєстровує всі вузли. Найближче до потреб редактора.
- Обгортки React/Vue/Svelte/Solid генеруються з шаблону на кожен компонент.

### Телеметрія (код, `telemetry/`)

POST на `https://shaders.com/api/telemetry`, вибірка **5 %** сесій (ліцензія пише «1-5%»), 5 с збору. Лише якщо
домен не shaders.com / localhost / 127.0.0.1. Компоненти `Preview` надсилають **завжди**, без вибірки. Вміст: випадковий
id сесії, fps і час кадру, тип рендерера, кількість draw calls і текстур, назва й порядок кожного компонента,
`window.location.hostname`, браузер, тип пристрою. Вимикається `disableTelemetry` або Do Not Track. Інші зовнішні
запити: Google Fonts, приклади медіа з shaders.com, `createPreview` тягне пресети з shaders.com.

### Ліцензії всередині репозиторію

- MIT © 2026 Shader Effects Inc.
- **Виняток: CC BY-SA 4.0** — дані плівкових LUT (RawTherapee Film Simulation Collection) у
  `shaders/FilmStock/stockLuts.ts` («The LUT data in this file is a derivative of that collection and remains
  CC BY-SA 4.0»). Share-alike — не копіювати.
- Код «adapted from paper-design/shaders (MIT)» у `std/effects/edgeGlow.ts`, `shaders/LightEdge`, `shaders/Heatmap`
  — ліцензію першоджерела не перевірено.
- Порт шуму з MaterialX (`gpu/kit/noise.ts`; MaterialX — Apache-2.0) без notice у файлі.
- GPL/MPL не знайдено.

## Чого Claude не бачив

- Сам проект за посиланням Богдана (потрібен вхід).
- Живу роботу редактора — лише код і тексти документації; відеоуроки не переглядались.
