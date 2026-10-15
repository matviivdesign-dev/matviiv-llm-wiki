# Реверс huyml.co (2026-10-15)

Контекст: сесія Claude Code у matviiv-llm-wiki. Богдан написав дослівно:
«https://rea.tools/ - а ти можеш реверс інженерію зробити з ось цим сайтом - https://huyml.co/».
Посеред роботи він попросив поставити REA (див. `2026-10-15-rea-install.md`).

Метод:
- curl HTML і всіх JS-чанків;
- Chrome: скріни, скрол, JS у консолі;
- REA CLI 6.5.0 `analyze-javascript-application` на скачаних бандлах;
- source maps Framer.

Код сайту тут не копіюється — лише назви, параметри й суть прийомів.

## Спостереження

**Платформа.** Framer: заголовки `server: Framer/24ab00f`, `framer-site-id`, коментар «Made in Framer», опубліковано 2026-09-10.
- Портфоліо дизайнера Huy Phan (Хошимін).
- Сторінки: `/`, `/about`, `/playground`, `/project/:slug`.
- CMS-колекції: `project` (19 записів) і `playground`. Поля playground: Title, video (.mp4), vimeo, Variant (9:16, 16:9, 4:3, 3:4, 1:1), Image, Date, Slug.
- Брейкпоінти Framer: 1100, 1200, 1440, 1800, 2400 px. Приховування — класи `hidden-<hash>` у медіазапитах.
- Стеки стають flex: `flex-flow`, `place-content`, `gap`. Рендер серверний (`ssr-variant`).

**Source maps публічні.** Поруч із кожним чанком лежить `*.mjs.map` з `sourcesContent`.
- Відновлено 56 файлів, серед них 20+ авторських код-компонентів.
- Головний — `Huyml.js` (~74 КБ, експорт `WebGLMagazineFramer`). Імпорти з esm.sh: three@0.179.1, gsap@3.13.0, normalize-wheel@1.0.1.

**3D-стрічка карток.**
- Будова: одна `InstancedMesh` з тонких боксів (BoxGeometry 50×50 сегментів) і `ShaderMaterial`. У браузері `meshCount` = 38 на 19 проектів. Що копії подвоєні для безкінечної стрічки — здогадка.
- Атлас: усі зображення склеюються на одному canvas у стовпчик і стають однією текстурою.
- Вершинний шейдер робить:
  - зациклення (`mod`);
  - розсування сусідів від центру;
  - вигин хвилею за швидкістю скролу (`uSpeedY` × `uScrollCurve`);
  - поворот центральної картки (`uFocusRotation*`);
  - підйом під курсором (`uHoverLift`).
- Інтро «гортання книжки» в шейдері є (`uProgress`, `uSplitProgress`), але обидва параметри стоять на 1 і в `Huyml.js` ніде не змінюються. Пошук обмежений цим файлом.
- Скрол не нативний: висота сторінки = висота екрана. Колесо й тач перехоплює компонент.
  - Тачпад і миша розрізняються.
  - Колесо миші — крок на одну картку (STEP), різкий жест — далі (FLICK).
  - Згладжування lerp.
- Клік і наведення: GPU-picking. Сцена рендериться в 1 піксель через `setViewOffset`, номер картки закодований у червоному каналі, піксель зчитується з render target.

**Дані з CMS через DOM.** Колекція проектів відрендерена на сторінці невидимою: `opacity: 0`, absolute, 19 посилань. Компонент читає з неї картинки, назви, посилання й slug за CSS-селекторами (опція «Use CMS DOM»).
- Налаштування компонента в редакторі Framer: Images, Page W/H, Center Gap, Scroll Curve, Trackpad, Mouse Wheel, Adaptive, Parallax, CMS-селектори, Wait Intro / Intro Event, Scroll Sound, Tick Sound та ін.

**Зв'язок компонентів — події `window`:**
- `webgl-magazine:center-change`, `webgl-magazine:intro-complete`, `webgl-magazine:external-scroll`;
- `page-sound:*`, `simple-page-transition:*`, `push-loader:complete`;
- глобальний стан `window.__webglMagazineCenterState`.

На подію центру реагують компоненти:
- `CenteredProjectInfoStack` — список праворуч;
- `ProjectTextSwitcher` — роль, дата запуску й нагороди ліворуч;
- `ProjectCounterReel` — лічильник «05/19».

**Решта:**
- прелоадер «HUY PHAN» — Lottie (lottie-web 5.12.2, `Loading.js`);
- аватар та інфопанель — Rive (`RivePlayer_vX.js`, `Riveinfo.js`, файли `.riv`);
- звуки скролу й наведення — mp3 через `Audio`, увімкнення пам'ятається в localStorage;
- власний перехід між сторінками ~2,3 с зі станом у sessionStorage;
- шрифти: BT Grotesk, BT Glyphius, F37 Bolton Trial.

**REA.**
- CLI-аналіз: 16 файлів, звіт JSON на 241 МБ, Evidence `ev_43105e03…`.
- Корисне з нього: маршрути, сховища (local/session storage), 1 worker і 10 посилань на source maps.
- Нерозібраним лишилося:
  - 8 inline-скриптів у HTML;
  - семантичні графи трьох великих чанків — не влізли в ліміт.

## Висновки й здогадки

- Головна знахідка — source maps Framer: код власних компонентів будь-якого Framer-сайту читається як вихідний.
- Для module.build: опублікований Framer-сайт показує, як auto layout і брейкпоінти стають CSS.
- Код належить автору сайту: брати прийоми, не копіювати.
