---
type: project
title: "module.build — план: картинки через RunPod serverless"
created: 2026-11-05
updated: 2026-11-05
status: active
sources:
  - raw/projects/penpot-ai/2026-11-05-runpod-serverless-plan-research.md
  - raw/notes/2026-11-05-runpod-what-is-it.md
tags: [module-build, runpod, flux, plan]
---
# module.build — план: картинки через RunPod serverless

Богдан: «напиги план як реалізувати чрез RunPod serverless». Батьківська сторінка — [[module-build]]; [факти й код](../../../raw/projects/penpot-ai/2026-11-05-runpod-serverless-plan-research.md).
Чому RunPod і скільки коштує — [[2026-11-05-module-build-self-hosted-image-svg]], [[2026-11-05-module-build-flux-cost]].

**Суть:** Nodes лишаються такими самими, змінюється лише те, куди сервер надсилає граф: не в ComfyUI на Mac, а в ComfyUI на RunPod. Без налаштувань RunPod локальний ComfyUI працює як зараз.
Зараз (2026-11-05, `7ff38ff`): нічого не зроблено, це план. Наступний крок: етап 0, потрібні акаунт і ключ ([[waiting]]).

## Що таке RunPod

Хмарна оренда GPU: як каршеринг, платиш за поїздку, а не купуєш авто. На сервері module.build GPU немає.

- **Pods:** машина з GPU, оплата весь час, поки ввімкнена, навіть у простої (опис із пам'яті, неперевірено).
- **Serverless, наш режим:** сервер надсилає завдання, RunPod запускає GPU й відпускає її після роботи. Оплата за секунди роботи, разом із запуском і кількома секундами очікування.

Користувач RunPod не бачить. Готової кнопки «згенерувати» там немає: модель кладемо самі. Промпти й картинки проходять через RunPod. Надійність компанії не перевірено ([джерело](../../../raw/notes/2026-11-05-runpod-what-is-it.md)).

## Перший крок (робить Богдан)

1. Акаунт на runpod.io.
2. Баланс $10 без автопоповнення: на етап 0 вистачить, до $25 поповнити перед пілотом.
3. API-ключ у 1Password, не в чат.
4. Написати «готово», якщо згоден на окремий репозиторій для Dockerfile.

Код module.build і production на цьому кроці не змінюються. Далі: репозиторій із Klein 4B, Богдан підключає GitHub у кабінеті RunPod, етап 0.

## Етап 0. Перевірити без змін у продукті (менше $1)

1. Окремий маленький репозиторій із Dockerfile, бо endpoint оновлюється лише через GitHub release.

   ```dockerfile
   FROM runpod/worker-comfyui:<версія>-base
   RUN comfy model download --url <klein-4b-fp8> --relative-path models/diffusion_models --filename flux-2-klein-4b.safetensors
   RUN comfy model download --url <qwen_3_4b> --relative-path models/text_encoders --filename qwen_3_4b.safetensors
   RUN comfy model download --url <flux2-vae> --relative-path models/vae --filename flux2-vae.safetensors
   ```

   Імена файлів ті самі, що в `KLEIN`, тому код не міняється. Моделі в образі, не на network volume: volume прив'язує до одного дата-центру.
2. Endpoint: active workers 0, max workers 2, FlashBoot увімкнений, execution timeout 120 с, EU-дата-центри. GPU: спершу 16 ГБ ($0,58/год), запасний 24 ГБ ($0,75/год).
3. Скрипт прожене наші графи `generate` і `edit`: 30 картинок.

**Готово, коли знаємо:** холодний і прогрітий час, реальну ціну картинки, чи вистачає 16 ГБ, чи є потрібні ноди в образі, чи проходить результат 2048², чи не з'їдає `ttl` результат, скільки чекати GPU в EU.

## Етап 1. Бекенд для Image і Edit

| Зараз | На RunPod |
|---|---|
| `toComfy` кладе картинку в ComfyUI | картинка в `input.images`, base64 |
| `/prompt` → `prompt_id` як job | `/run` → id у новому `upstream_id`; job — наш `randomUUID()` |
| `/history`, `/queue`, `/view` | `/status/{id}`, PNG з `output.images[0].data` |
| `PreviewImage`, ім'я `… [temp]` | `SaveImage`, просто ім'я |

- Новий файл `flow-runpod.ts` із двома функціями: `submit` і `status`. У `flow.ts` — розгалуження за `RUNPOD_ENDPOINT_ID`. Без нього все працює через ComfyUI.
- Міграція (номер перевірити перед роботою; зараз остання 0023): `flow_jobs.upstream_id text`.
- `/run` з `policy`: `executionTimeout` 120 с, `ttl` 15 хв (звірити з етапом 0).
- Статуси: `IN_QUEUE` → queued, `IN_PROGRESS` → running, `COMPLETED` → зберегти PNG, `FAILED`/`CANCELLED`/`TIMED_OUT` → error.
- Клієнтський `file` і `workspaceEditor` лишаються. Результат із RunPod перевіряти: `isPng`, до 40 МБ, порожній `images` — це помилка.
- Для Edit зменшити картинку через `sharp` до ~1 Мп до надсилання (граф і так масштабує до 1 Мп). Текст замість «ComfyUI on this Mac» — нейтральний, без нових елементів UI.
- Ключ лише в env сервера.

**Пастки, вже знайдені в коді:**

- `PreviewImage` дає тип `temp`, воркер його мовчки пропускає й повертає успіх без картинок.
- `flow_jobs.id` — це `uuid`, а формат id RunPod не гарантований, тому свій UUID.
- Запит `/run` до 10 МБ, а завантаження в Nodes до 40 МБ; base64 додає третину, тож лишається ~7 МБ.
- Результат живе 30 хв. Тому перша версія свідомо приймає: якщо вкладка закрита довше, показуємо зрозумілу помилку. Якщо це почне дратувати — фоновий збір на сервері.

**Тести:** fake RunPod (SaveImage у графі, немає `[temp]`, статуси, не-PNG і порожній результат відхиляються, чужий файл не бачить job) + одна перевірка на справжньому endpoint. За `AGENTS.md`: feature з acceptance ID, `lint`, `typecheck`, `npm test`, `test:access:postgres`, `test:migrations:postgres`, `arch:check`.

## Етап 2. Стеля витрат

- Рівні: баланс RunPod $25 без auto-pay → max workers 2 (щонайбільше ≈ $1,50/год на 24 ГБ) → квота в продукті.
- Таблиця `flow_usage (workspace, місяць, кількість)`: окремо від `flow_jobs`, бо ті зникають із файлом, і видалення файлу скидало б лічильник. Пропозиція: 100 запусків на місяць під час пілота й до 10 на хвилину, інакше 429.
- У лог: `delayTime`, `executionTime`, щоб рахувати фактичну ціну.

## Етап 3. Production

Перед деплоєм:

- Диск: зовнішні бекапи за планом [[2026-11-03-module-build-server-economics]], бо картинки лишаються на VPS, а 30 копій множать їх.
- Privacy Policy: RunPod як обробник, промпти й картинки йдуть до нього. Перевірити DPA.
- Деплой лише після окремого «так» Богдана.

Потім `RUNPOD_API_KEY` і `RUNPOD_ENDPOINT_ID` у env, тест на своєму workspace, тиждень спостереження за ціною.

## Етап 4. Remove background і Upscale

- BiRefNet додати в образ; вхід до ~7 МБ, більші — зменшувати або зрозуміла помилка.
- Upscale — спершу замінити некомерційний 4x-UltraSharp ([[2026-11-05-module-build-image-models]]). Результат 4× завеликий для base64, тому S3 через `BUCKET_*`.

## Етап 5. SVG (окремо, після картинок)

VTracer працює без RunPod. OmniSVG чи InternSVG — лише якщо виграють порівняння, окремим endpoint зі своїм handler: це не ComfyUI. Див. [[2026-11-05-module-build-self-hosted-image-svg]].

## Ризики

- `worker-comfyui` — AGPL-3.0. Беремо без змін як окремий сервіс; перед продажем перевірити юридично.
- Немає вільного GPU в EU: черга без кінця. `ttl` обмежує очікування; якщо етап 0 покаже довгі черги, відкрити інші регіони й сказати про це в Privacy Policy.
- Поведінка serverless при нульовому балансі не описана: перевірити.
