---
type: answer
title: module.build — як зараз працює генерація зображень
created: 2026-12-02
updated: 2026-12-02
sources:
  - raw/projects/penpot-ai/2026-10-07-flow-step1-session.md
  - raw/projects/penpot-ai/2026-10-07-nodes-step2-session.md
  - raw/projects/penpot-ai/2026-11-05-image-models-research.md
tags: [module-build, nodes, flux, comfyui, image-generation]
---

**Питання (2026-12-02):** «як наразі працює генерація зображень?» Зібрано з [[module-build-flow]],
[[2026-11-05-module-build-image-models]], [[2026-11-05-module-build-flux-cost]],
[[2026-11-05-module-build-self-hosted-image-svg]], [[module-build-runpod-plan]], коду `module.build-next` на `main` `bf65191f`
(`packages/server/src/flow.ts`, `packages/model/src/flow.ts`, `packages/app/src/workspace/FlowPage.tsx`) і перевірки
проду 2026-12-02.

## Коротко

Картинки робить лише сторінка Nodes: вузли з'єднуються у ланцюжок, сервер ставить граф у чергу ComfyUI на тій самій
машині, де працює сервер, модель одна — FLUX.2 Klein 4B. Інших шляхів немає: агент у чаті картинок не генерує (на
Nodes-сторінці він лише каже, що редагувати флоу ще не вміє), у мості Codex `image_generation` вимкнено. На проді
ComfyUI немає: `COMFY_URL` не задано, тож Run відповідає «ComfyUI isn't answering on this Mac (port 8188)»; таблиця
`flow_jobs` порожня, у лозі сервера за 30 днів жодної роботи. Працює це тільки на Mac Богдана з його ComfyUI, де 2026-12-02 файлу моделі Klein уже немає (розділ «Mac Богдана»): лендинг
показує вузли з FLUX.2 Klein 4B, а користувачам проду вони не дають картинок. Бекенд для проду вирішено 2026-11-05:
RunPod serverless, план [[module-build-runpod-plan]] на шість етапів, без руху — етап 0 чекає на його акаунт і ключ
RunPod ([[waiting]]).

## Як влаштовано (код `main` `bf65191f`)

- **Вузли** (`packages/model/src/flow.ts`): Prompt (текст), File (своя картинка: завантажена, кинута, вставлена або за
  посиланням), Layer (шар чи борд дизайн-сторінки цього файлу, знімається наново при кожному Run), Image (слова →
  картинка), Edit (картинка + слова → картинка), Remove background, Upscale. Дроти лише між портами одного типу
  (text / image); вхід бере один дріт, вихід живить скільки завгодно.
- **Модель одна**: `flux2-klein-4b`, підпис «ComfyUI on this Mac». Розміри: 1:1 1024², 4:3 1152×864, 3:4 864×1152,
  3:2 1248×832, 2:3 832×1248, 16:9 1360×768, 9:16 768×1360. Upscale ×2 або ×4.
- **Сервер** (`packages/server/src/flow.ts`, маршрути `/api/flow/*`): `upload` — PNG до 40 МБ, сторона до 8192 px,
  рахується у сховище воркспейсу; `fetch` — картинка за публічним посиланням (PNG, JPEG, GIF, WebP, AVIF); `run` з
  `op` generate / edit / removeBg / upscale — граф ComfyUI з шаблонів: Klein на 4 кроки без guidance, негатив
  обнулено; edit дає картинку як референс-латент на ~1 Мп зі збереженням пропорцій; removeBg — BiRefNet; upscale —
  4x-UltraSharp, ×2 через зменшення вдвічі; `run/<job>` — queued (з місцем у черзі) / running / done / error через
  `/history` і `/queue` ComfyUI; `image/<file>/<id>` — PNG з `data/flow/<file>/<id>.png`; `adopt` — копіювання
  картинок між файлами. Чергу ComfyUI сервер не перериває і не чистить: нею користується і сам Богдан.
- **Адреси**: `COMFY_URL`, за замовчуванням `http://127.0.0.1:8188`; `FLOW_DIR`, за замовчуванням
  `packages/server/data/flow/`. Запит до ComfyUI чекає до 30 с; вхідна картинка йде в тимчасову теку ComfyUI.
- **Хто може**: редактори воркспейсу, які редагують файл; не той, кому файл розшарено, і не viewer, якого Share
  зробив редактором файлу (аудит 2026-11-19). Картинки Nodes поки не рахуються у сховищі воркспейсу (shortcut в
  `assets.ts`), лише коли переходять в assets.
- **Клієнт** (`FlowPage.tsx`): React Flow (MIT), картка вузла за виглядом Weavy; Run спершу запускає те, що живить
  вузол і не має свіжої картинки (`planFlowRun`); робота записується у вузол, тож інша вкладка чи перезавантаження
  далі питають про неї. Експорт і імпорт `.module`, Community копіюють картинки Nodes разом із файлом.

## Прод (перевірено 2026-12-02)

| | |
|---|---|
| `COMFY_URL` на проді | не задано, тобто 127.0.0.1:8188, де нічого не слухає |
| Записів у `flow_jobs` | 0 |
| Рядків `flow:` у лозі сервера за 30 днів | 0 |
| `data/flow` на проді | 2 файли, 9 картинок, найновіша 2026-11-24: завантажені чи імпортовані, не згенеровані |

## Що вирішено і що чекає

- Рішення 2026-10-07: ComfyUI локально — перший бекенд, fal.ai через серверний проксі — наступний, не перший
  ([[module-build-flow]], «Рішення»). Досі так.
- Дослідження 2026-11-05, що додати і де запускати: [[2026-11-05-module-build-image-models]] (ліцензії: Klein 4B
  Apache 2.0, BiRefNet MIT, 4x-UltraSharp CC-BY-NC-SA, некомерційна), [[2026-11-05-module-build-flux-cost]],
  [[2026-11-05-module-build-self-hosted-image-svg]] (рекомендація RunPod serverless: VPS без GPU, GPU Hetzner лише
  помісячно). Того ж дня він обрав RunPod serverless і попросив план — [[module-build-runpod-plan]]: етап 0 перевірка
  без змін у продукті (менше $1), етап 1 `flow-runpod.ts` із `submit` і `status` та розгалуження у `flow.ts` за
  `RUNPOD_ENDPOINT_ID`, далі стеля витрат, production, Remove background і Upscale, SVG. На `main` коду RunPod немає
  (2026-12-02).
- У [[waiting]] з 2026-11-05: акаунт і ключ RunPod для етапу 0 (без них план стоїть, а Nodes на проді не працює);
  замінити 4x-UltraSharp перед продажем.

## Mac Богдана (перевірено 2026-12-02)

ComfyUI 0.34 працює з `~/projects/AI image` (`run.sh`, порт 8188). Енкодер `qwen_3_4b` (7,5 ГБ), VAE `flux2-vae`,
BiRefNet і 4x-UltraSharp лежать у `models/text_encoders`, `models/vae`, `models/background_removal`,
`models/upscale_models`. Самого файлу `flux-2-klein-4b.safetensors` (7,75 ГБ, був у `models/diffusion_models`,
ComfyUI показував його 2026-11-25) на Mac немає: тека `diffusion_models` змінилась 2026-12-01 о 20:31 і порожня,
`UNETLoader` віддає порожній список, у Кошику, на зовнішньому диску MATVIIV_4 і в кеші Hugging Face файлу немає; диск
заповнений на 98 % (44 ГБ вільних). Хто й чому прибрав — невідомо. Тож зараз вузли Image і Edit не працюють і
локально, лише Remove background і Upscale; щоб повернути — завантажити файл знову у `models/diffusion_models`
(BF16 7,75 ГБ або fp8 4,1 ГБ з `black-forest-labs/FLUX.2-klein-4b-fp8`, як у [[module-build-runpod-plan]]).

## Не перевірено

- Швидкість ~30 с на 1024² виміряна у жовтні, не перемірював.
