# 2026-11-05 — факти для плану RunPod serverless у module.build

Контекст: після огляду [свого запуску картинок і SVG](2026-11-05-self-hosted-image-svg-research.md) Богдан написав дослівно:
«напиги план як реалізувати чрез RunPod serverless». Перевірено 05.11; код — `~/module.build-next`, origin/main `7ff38ff`.

## Код

- `packages/server/src/flow.ts`: `POST /api/flow/run` будує граф на сервері, шле в ComfyUI `/prompt`; `GET /api/flow/run/:job` читає `/history`, `/queue`, `/view` і зберігає PNG у `FLOW_DIR/<file>/<job>.png`.
- Вихід усіх графів — `PreviewImage`. Вхідна картинка: `toComfy` завантажує її в temp-папку, ім'я `… [temp]`.
- `flow_jobs.id` — `uuid` (`db/schema.ts:349`); `flow.ts` перевіряє job через `UUID` і використовує його як ім'я файлу.
- `MAX_UPLOAD` 40 MB. `sharp` уже в залежностях сервера.
- `config.ts:57`: `COMFY_URL`, типово `127.0.0.1:8188`. Значення на production не перевірялось.
- `request-budgets.ts` — ліміти байтів на запит, не квоти. Квот на генерацію у `flow.ts` немає.
- Доступ: `workspaceEditor` — лише учасник workspace, який може редагувати файл. Граф будує сервер, клієнт його не надсилає.
- Тексти про ComfyUI: `DOWN` у `flow.ts`, `FLOW_MODELS.where` у `packages/model/src/flow.ts:61`, «Sending to ComfyUI…» і «Waiting for ComfyUI…» у `FlowPage.tsx:276,345`.
- Тести: fake ComfyUI в `packages/server/test/access.postgres.test.ts:299`; e2e `nodes.mjs`, `flow-late-job.mjs`. Остання міграція `0023_file_pins.sql`.
- `FlowPage.tsx:277`: `s.ahead ?` — без `ahead` показує просто «Queued».

## worker-comfyui

[Репозиторій](https://github.com/runpod-workers/worker-comfyui): AGPL-3.0. Образ `runpod/worker-comfyui:<version>-base` без моделей.
`input.workflow` — граф; `input.images` — `{name, image}` у base64. Вихід `output.images[]`: `type` base64 або s3_url, `data`.

[handler.py](https://raw.githubusercontent.com/runpod-workers/worker-comfyui/main/handler.py): картинки типу `temp` пропускаються без помилки; якщо інших немає, результат успішний: `{"status": "success_no_images", "images": []}`.
Вхідна картинка завантажується в ComfyUI як `name` без параметра type. S3 вмикає `BUCKET_ENDPOINT_URL`, інакше base64.

[Customization](https://raw.githubusercontent.com/runpod-workers/worker-comfyui/main/docs/customization.md): рекомендований власний Dockerfile: `comfy model download --url … --relative-path models/<folder> --filename <ім'я у воркфлоу>`. Network volume — `/runpod-volume/models/…`, для дуже великих або часто змінних моделей.
[Configuration](https://raw.githubusercontent.com/runpod-workers/worker-comfyui/main/docs/configuration.md): `BUCKET_ENDPOINT_URL`, `BUCKET_ACCESS_KEY_ID`, `BUCKET_SECRET_ACCESS_KEY`.
Ліміти запиту: 10 MB для `/run`, 20 MB для `/runsync` (README воркера).

## RunPod

- [Запити](https://docs.runpod.io/serverless/endpoints/send-requests): `/run`, `/status`, `/cancel`; заголовок `authorization: Bearer`. Результат `/run` зберігається 30 хвилин. `executionTimeout` типово 10 хв; `ttl` типово 24 год, «total lifespan of the job before deletion».
  Webhook є, 2 повтори. Опитування перевіряє `COMPLETED`, `FAILED`, `CANCELLED`, `TIMED_OUT`.
- [Налаштування](https://docs.runpod.io/serverless/endpoints/endpoint-configurations): active workers 0; max workers типово 3; idle timeout у консолі 5 с, у REST v2 10 с; FlashBoot у консолі ввімкнений, у REST вимкнений; network volume прив'язує до одного дата-центру; до трьох типів GPU у пріоритеті.
- [GitHub](https://docs.runpod.io/serverless/workers/github-integration): Dockerfile у репозиторії; `docker build` до 30 хв, уся збірка до 160 хв, образ до 80 GB; push не оновлює endpoint, оновлює лише GitHub release; приватні базові образи не підтримуються; один GitHub-акаунт на акаунт RunPod.
- [Cached models](https://docs.runpod.io/serverless/endpoints/model-caching): один кешований HF-репозиторій на endpoint, завантажуються всі файли репозиторію, custom-воркер сам шукає шлях.
- [Оплата](https://docs.runpod.io/get-started/billing-information): передоплата, auto-pay необов'язковий, старт від $10, ліміт $80/год. Що відбувається із serverless при $0, не описано.

## Модель

Hugging Face `black-forest-labs/FLUX.2-klein-4b-fp8`: `flux-2-klein-4b-fp8.safetensors`, 4,1 GB. [ComfyUI](https://docs.comfy.org/tutorials/flux/flux-2-klein): `qwen_3_4b.safetensors` у `text_encoders`, `flux2-vae.safetensors` у `vae`. Мінімальна версія ComfyUI не вказана.

## Не перевірено

Наявність у базовому образі нод `Flux2Scheduler`, `ReferenceLatent`, `RemoveBackground`; поля `delayTime` і `executionTime` у `/status` (з пам'яті); URL `api.runpod.ai/v2/<endpoint>` (з пам'яті); DPA RunPod; чи скорочує `ttl` збереження результату.
