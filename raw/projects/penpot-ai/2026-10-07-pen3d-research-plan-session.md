# penpot-ai — Pen 3D: дослідження 3D-редакторів і план (2026-10-07)

Сесія Claude Code `4be9ae94` (запущена з `~/matviiv-llm-wiki`). Без секретів.
Формат: запит Богдана (дослівно) → що перевірено → що Claude відповів. Зірки, ліцензії й дати
репозиторіїв — з GitHub API і npm 2026-10-07; решта — з веб-пошуку того ж дня (посилання поруч).

## 1. Запит: open-source аналоги Spline

Богдан: «поресерч будь ласка всюди і в тому числі на github чи є десь 3д опенсорс рушії. на кшталт spline».

Висновок Claude: **повного open-source аналога Spline немає** (браузерний 3D-редактор для дизайнерів
зі станами, подіями й експортом на сайт). Є шматки.

Перевірено через GitHub API (зірки, ліцензія, останній push):

| Репозиторій | Що це | Ліцензія | Зірки | Останній push |
|---|---|---|---|---|
| playcanvas/editor | Браузерний редактор PlayCanvas, фронтенд відкрито в серпні 2025 | MIT | 1 332 (рушій 16 988) | 2026-10-06 |
| BabylonJS/Editor | Редактор Babylon.js; v5 — десктоп Windows/macOS, редактор кривих анімації | Apache-2.0 | 1 112 | 2026-10-05 |
| gavinyork/zephyr3d | Рушій + редактор у браузері й Electron з MCP-сервером | MIT | 137 | 2026-10-06 |
| mrdoob/three.js | Бібліотека; простий редактор у складі | MIT | 116 286 | 2026-10-06 |
| mlt131220/Astral3D | Редактор на Vue3 + three.js, BIM/CAD | Apache-2.0 | 2 507 | 2026-10-06 |
| theatre-js/theatre | Редактор анімації; core Apache-2.0, studio AGPL-3.0 | Apache-2.0 / AGPL-3.0 | 12 727 | 2024-08-14 |
| cables-gl/cables | Нодовий редактор WebGL, браузер + standalone | MIT (`package.json`, `cables_dev/LICENCE`) | 564 | 2026-10-06 |
| polygonjs/polygonjs | Нодовий редактор; рушій MIT, редактор платний (ліцензія v1/v2 у README) | MIT (рушій) | 818 | 2026-08-08 |
| roman01la/threegn | Процедурна геометрія як ноди Blender | EPL-2.0 | 360 | 2024-11-29 |
| pmndrs/triplex | Візуальний редактор React Three Fiber, пише правки в код | AGPL-3.0 (файли `LICENSE` у `packages/*`, `apps/*`) | 1 323 | 2026-06-11 (останній коміт 2026-01-25) |
| threlte/threlte | 3D-фреймворк для Svelte | MIT | 3 341 | 2026-09-24 |
| aframevr/aframe-inspector | Інспектор сцен A-Frame | MIT | 689 | 2026-07-14 |
| xiangechen/chili3d | CAD у браузері | AGPL-3.0 | 4 883 | 2026-09-19 |
| zhangbo126/ThreeFlow | Редактор на three.js + Vue3 | AGPL-3.0 | 89 | 2026-09-28 |
| JannisX11/blockbench | Low-poly редактор моделей | GPL-3.0 | 6 024 | 2026-10-05 |
| splinetool/react-spline | React-обгортка сцен Spline (MIT); `@splinetool/runtime` 2.0.73 на npm без ліцензії | MIT / — | 1 424 | 2026-03-13 |

Інше:
- Theatre.js: README каже, що розробку 1.0 тимчасово перенесено в приватний репо; останні публічні
  коміти — 2024-04-11 «Add the 1.0 notice», 2024-02-01, 2024-01-03.
- PlayCanvas Editor: відкрито лише фронтенд; README вимагає наявний акаунт на login.playcanvas.com
  (`PC_LOGIN_HOST`, cookie сесії) — без їхнього бекенда не працює.
- Needle Engine: безкоштовно лише для оцінки (7 днів), навчання й некомерційних проєктів з водяним
  знаком; комерційно — Pro €49 на людину на місяць (річна оплата) —
  https://cloud.needle.tools/faq/can-i-use-needle-engine-for-commercial-projects, https://needle.tools/pricing.
- pmndrs/react-three-editor — в архіві з 2023-03-02. stephomi/sculptgl — в архіві.
- Show HN (Algolia): Zephyr3D (2025-11-26), Nexus.js «Fabric.js for 3D» (2025-06-16, 91 бал; сторінка
  punk.cam/lab/nexus віддала 404).
- Джерела про PlayCanvas: https://blog.playcanvas.com/playcanvas-editor-frontend-is-now-open-source;
  про Babylon Editor v5: https://forum.babylonjs.com/t/babylon-js-editor-v5/60359; про cables:
  https://cdm.link/2024/08/cables-gl-open-offline/.

## 2. Запит: «Zephyr3D - що це таке?»

З README і GitHub API (2026-10-07):
- Рушій на TypeScript для браузера: WebGL, WebGL2, WebGPU; шейдери пишуться на TypeScript, рушій
  генерує GLSL/WGSL. PBR, тіні, пост-обробка, рельєф, вода, анімація (скелетна, ключові кадри, IK).
- Редактор у браузері (zephyr3d.org/editor) і десктопна збірка на Electron: локальні проєкти,
  вбудований MCP-сервер для ШІ-агентів, вбудований LLM-асистент. Скрипти поведінки — TypeScript.
  За документацією редактора — збірка проєкту для WebGL/WebGPU однією кнопкою
  (https://zephyr3d.org/doc/en/editor/overview.html).
- README: «developed and maintained by one person in their free time»; до 1.0 не дійшов, API
  змінюється між мінорними версіями.
- Репо з 2024-02-02; 137 зірок, 20 форків; комітів: gavinyork 2 123, SkyHunter777 178, gaoyakun 48.
  npm `@zephyr3d/scene` 0.9.27, ~159 завантажень на тиждень.
- Станів і подій без коду, як у Spline, у документації не знайдено.

Висновок Claude: як фундамент ризикований (одна людина); цінна ідея — агент керує редактором через MCP.

## 3. Запит: «що ти би порекомендував щоб зробити spline у браузері?»

Рекомендація Claude: не брати готовий редактор, а скласти свій із бібліотек; сцена — JSON, three.js
лише малює її (тоді undo, спільна робота, агент через MCP і експорт працюють з тими самими даними).

Бібліотеки (GitHub API 2026-10-07):

| Для чого | Бібліотека | Ліцензія | Зірки |
|---|---|---|---|
| Малювання | three.js (npm 0.186.1) | MIT | 116 286 |
| React-обгортка | pmndrs/react-three-fiber (9.8.1, peer react ≥19 <19.4; остання 8.x — 8.18.0 від 2025-02-19, react ≥18 <19) | MIT | 32 761 |
| Помічники R3F | pmndrs/drei (остання 9.x — 9.122.0 від 2025-02-19, react ^18) | MIT | 9 915 |
| Булеві операції | elalish/manifold / gkjohnson/three-bvh-csg | Apache-2.0 / MIT | 2 336 / 947 |
| Швидкий вибір об'єкта | gkjohnson/three-mesh-bvh | MIT | 3 504 |
| Камера | yomotsu/camera-controls | MIT | 2 432 |
| 3D-текст | protectwise/troika | MIT | 1 976 |
| Ефекти | pmndrs/postprocessing | Zlib | 2 874 |
| Фізика | dimforge/rapier.js | Apache-2.0 | 698 |
| Спільна робота | yjs/yjs | MIT | 22 901 |
| Стиснення glTF | donmccurdy/glTF-Transform | MIT | 1 980 |
| Gaussian splats | sparkjsdev/spark | MIT | 3 692 |

Не брати: studio Theatre.js і Triplex (AGPL), GSAP (ліцензія забороняє інструменти-конструктори
анімацій — з пам'яті Claude про Animate), Needle (комерційна ліцензія).

## 4. Запит: «задачи мати 3д редактор у вигляді spline і генерувати та робити 3д сцени для вебсайтів»

Claude розділив «генерувати» на два завдання:
1. **Скласти сцену** — Claude через MCP-інструменти змінює JSON сцени (об'єкти, матеріали, світло,
   стани, події, анімація).
2. **Згенерувати окрему модель** (текст/картинка → GLB):
   - Tripo / Meshy API — ~$0.10–0.30 за модель; Rodin — від ~$0.50
     (https://www.3daistudio.com/blog/best-3d-model-generation-apis-2026,
     https://apicostcalc.com/meshy-vs-tripo3d-vs-rodin-3d-model-cost-calculator.html).
   - Hunyuan3D 2.1 (Tencent) — відкриті ваги, але ліцензія виключає ЄС, Велику Британію й Південну Корею
     (https://triposr.org/blog/hunyuan3d-vs-trellis); запускається на Mac через ComfyUI з MPS
     (https://zenn.dev/renue/articles/144cd47fbe9d7a).
   - TRELLIS.2 (Microsoft, грудень 2025) — код MIT, але лише Linux і від 24 ГБ відеопам'яті NVIDIA;
     текстурування залежить від nvdiffrast (NVIDIA Source Code License — для комерції потрібен окремий дозвіл).
   - Poly Haven — готові моделі, текстури, HDRI під CC0.
- Перевірено локально: Mac — Apple M2 Max, 96 ГБ; ComfyUI на `127.0.0.1:8188` працює на `mps`.
- Сайти Богдана — Next.js (зі стартер-кіта: GSAP + Lenis), тож експорт — React-компонент-плеєр,
  прив'язка до скролу, стиснені моделі, картинка-заглушка.
- У цій відповіді Claude радив окремий застосунок; наступні повідомлення Богдана це змінили.

## 5. Запити: модуль у Penpot

Богдан: «я про інстурмент для penpot щоб був в середині 3д ректор у вигляді spline», посеред відповіді —
«це прсто окремий модуль у penpot».

Перевірено в `~/penpot/plugins/ai-chat-src`: панелі — окремі точки збірки esbuild (`board-app.jsx`,
`animate-pane.jsx` у `build.mjs`), плагін на React 18 (`react ^18.3.1`). Animate тримає дані в shared
plugin data шарів (`aianim/*`).

## 6. Запит: окремий тип файлу

Богдан: «як у фігмі є фігма файл фігма слайдc так само я би хотів pen 3в».

Перевірено в README плагіна, розділ «Board pages»: тип сторінки — shared plugin data
`aichat/pageType = board`; Excalidraw у iframe накриває полотно; сцена — у даних сторінки, простір
`aiboard`, ключ на кожен елемент (`el:<id>`) і картинку (`file:<id>`); Penpot зберігає й ділить це як
будь-яку зміну, правки різних елементів не конфліктують, чужі правки приходять за ~5 с.

План, який Claude запропонував:
- **Pen 3D — окремий тип файлу** (позначка у файлі, `aichat/fileType = 3d`), як Figma Slides поруч із
  Figma Design; при відкритті — 3D-редактор на все полотно в тій самій оболонці penpot-ai.
- Дані — як у дошок: ключ на кожен 3D-об'єкт у даних плагіна; моделі GLB — у `ai-store`, у сцені лише
  посилання.
- Дашборд: «New → Design file / 3D file», картка з мініатюрою-знімком і позначкою 3D.
- Редактор: зліва дерево об'єктів, справа властивості/матеріал/стани/події, знизу таймлайн, сторінки
  файлу — сцени; Claude у чаті будує сцену.
- Стек: three.js напряму без React Three Fiber (R3F 9 вимагає React 19; 8.x під React 18 востаннє
  оновлювався 2025-02-19); панелі на React 18.
- Кроки: 1) тип файлу (кнопка на дашборді, позначка, порожній редактор; перевірка — створив, відкрив,
  перезавантажив, лишається 3D); 2) редактор (фігури, стрілки, властивості, світло, матеріали, камера,
  збереження через Penpot); 3) Claude генерує сцену; 4) стани, події, таймлайн (логіка з Animate);
  5) експорт для сайтів; 6) генерація моделей (API, потім ComfyUI); 7) вставка 3D у дизайн-файли.
- Не перевірено: чи є дані плагіна на рівні файлу (інакше — на першій сторінці); як підмінити
  мініатюру файлу на дашборді.

## 7. Рішення Богдана

«давай тоді реалізовувати. зафіксуй з самого початку план у wiki».

## Інше в сесії

- Сесія `4e` (робота над Animate, гілка `animate/marquee` у `~/penpot-work`, тестовий сервер на портах
  9041/9042) попередила про свої файли (`src/animate-pane.jsx`, `src/animate/store.js`, `src/animate.css`,
  `test/animate.mjs`) і спільну чергу тестів (`test/lock.mjs`). Перші кроки Pen 3D — дашборд і нові
  файли, перетину немає; перед таймлайном Animate і злиттям у `main` — домовитись.
