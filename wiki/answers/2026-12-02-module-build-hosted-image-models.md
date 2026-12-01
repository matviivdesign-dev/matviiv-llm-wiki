---
type: answer
title: module.build — як підключити моделі картинок як у Weave (GPT Image, Nano Banana, Ideogram, FLUX, Recraft, Higgsfield)
created: 2026-12-02
updated: 2026-12-02
sources:
  - raw/notes/2026-12-02-module-build-wants-weave-models.md
  - raw/projects/penpot-ai/2026-10-07-flow-research.md
  - raw/projects/penpot-ai/2026-11-05-image-models-research.md
tags: [module-build, nodes, image-models, fal, api]
---

**Питання (2026-12-02):** «мені для генерації зображення потрібно підключити ці всі моделі. як це зробити?» зі
скриншотом picker'а «Generate from text» на 16 моделей (сирий запис у `sources`). Зібрано з
[[2026-12-02-module-build-image-generation]], [[module-build-flow]], [[module-build-runpod-plan]], досліджень 07.10 і
05.11, живого каталогу Vercel AI Gateway і сторінок fal.ai та Higgsfield (посилання внизу).

## Коротко

Усі 16 — хостовані моделі (відкриті ваги лише у FLUX Dev і Klein), свій GPU їх не дасть; підключаються лише через
API. Найменше коду — один агрегатор з одним ключем і одним адаптером у `flow.ts`, а кожна модель — рядок каталогу.
fal.ai має 15 із 16 (усі, крім Higgsfield, що живе лише на власному API); Vercel AI Gateway — 11 із 16 (без Ideogram,
Higgsfield, Flux Dev LoRA і Flux Fast). Рекомендація: fal.ai; Higgsfield окремим адаптером лише якщо він справді
потрібен. Робота на один-два дні після того, як буде ключ; далі кожна нова модель — один рядок каталогу.

## Де яка модель є (перевірено 2026-12-02)

| Картка у picker'і | fal.ai | Vercel AI Gateway | Інше |
|---|---|---|---|
| GPT Image 2.6 | `openai/gpt-image-2.6/{flare,sunburst}/text-to-image` і `/edit` | `openai/gpt-image-2.6-flare`, `-sunburst` | OpenAI API напряму |
| GPT Image 2.5 | є (стаття fal) | `openai/gpt-image-2.5-flare`, `-sunburst` | |
| ChatGPT Images 2.0 | `openai/gpt-image-2` (тег chatgpt-images-2; BYOK через `openai_api_key`) | `openai/gpt-image-2` | відповідність назви — здогадка за тегом |
| Nano Banana 2.1 | `google/nano-banana-2.1` і `/edit` | `google/gemini-nano-banana-2.1` | |
| Ideogram V4.5 | `ideogram/v4.5` і `/edit` | немає | |
| Flux 3 Image | підтверджено лише FLUX 3 Klein LoRA ($0.012/MP) | `bfl/flux-3-image` ($0.048 за 1024²) | BFL API |
| Flux 2 Dev LoRA | `fal-ai/flux-2` ($0.012/MP) | немає | |
| Flux 2 Pro | `fal-ai/flux-2-pro` ($0.03 за перший MP) | `bfl/flux-2-pro` | |
| Flux 2 Flex | є ($0.05/MP) | `bfl/flux-2-flex` | |
| Higgsfield Image | немає | немає | лише `api.higgsfield.ai` (Soul та інші), ключ `Key ID:SECRET`, async |
| Flux Pro 1.1 Ultra | є | `bfl/flux-pro-1.1-ultra` ($0.06) | |
| Flux Pro 1.1 | є | `bfl/flux-pro-1.1` ($0.04) | |
| Flux Fast | schnell $0.003/MP, FLUX 2 Flash $0.005/MP | немає | |
| Flux Dev LoRA | `fal-ai/flux-lora` ($0.035/MP) | немає | |
| Recraft V4 | є (точний id не підтверджено, схоже `recraft/v4.1`) | `recraft/recraft-v4` ($0.04, вектор $0.08) | Recraft API |
| Recraft V3 | є | `recraft/recraft-v3` ($0.04) | |

Ціни AI Gateway — з живого каталогу; fal-ові для FLUX.2 — зі сторінок минулого року, перед продажем перевірити.

## Як це зробити у module.build (найменша зміна)

1. **Каталог** у `packages/model/src/flow.ts`: `FLOW_MODELS` з одного рядка стає списком
   `{ id, name, provider: "comfy" | "fal", endpoint, edit?, sizes, priceCents }`. Вузол Image уже тримає `model` і бере
   розміри з каталогу, тож лишається список у наявному полі моделі; сітка карток як у Weave — лише якщо Богдан
   намалює її на борді.
2. **Адаптер** `packages/server/src/flow-fal.ts`: `submit(endpoint, input)` → `POST https://queue.fal.run/<endpoint>`
   з `Authorization: Key <FAL_KEY>` → `request_id`; `status(request_id)`; `result` → PNG за посиланням →
   `keepFlowPicture`. Вхідна картинка для Edit — data URI з нашого `data/flow`, щоб нічого не публікувати. У `flow.ts`
   маршрут `run` гілкується за `provider` моделі; ComfyUI лишається як є.
3. **Таблиця** `flow_jobs` + колонка `provider` (міграція 0043), бо `run/<job>` має знати, кого питати; id запиту fal —
   UUID, як prompt id ComfyUI, тож колонка `id` підходить без змін.
4. **Ключ.** `FAL_KEY` у `.env` сервера (домашній ключ) і, за бажання, ключ воркспейсу у `team_integrations` (kind
   `fal`), запечатаний як ключі Claude (`v2.` під `KEY_SEAL_SECRET`). У браузер ключ не потрапляє ніколи.
5. **Гроші.** Ціна з каталогу пишеться у `flow_jobs` → стеля на воркспейс на місяць, як ліміти Claude; без стелі
   один вечір агента чи користувача може спалити рахунок.
6. **Edit.** Моделі з `/edit` (GPT Image 2.6, Nano Banana 2.1, Ideogram 4.5, FLUX.2 pro) отримують його у каталозі;
   вузол Edit бере endpoint моделі замість графа Klein.
7. **Тести.** Фальшивий fal-сервер у `test/` (статуси, не-PNG, порожній результат, чужий файл не бачить job) і одна
   перевірка на справжньому ключі — як у [[module-build-runpod-plan]] для RunPod.
8. **Higgsfield** — окремий адаптер (`api.higgsfield.ai`, async submit і poll), близько пів дня; або пропустити.

Порядок: fal із п'ятьма моделями (GPT Image 2.6, Nano Banana 2.1, FLUX.2 pro, Recraft V4, Ideogram 4.5) → решта як
рядки каталогу → Higgsfield за потреби. Оцінка: один-два дні на адаптер, каталог, міграцію, UI і тести; плюс пів дня
на Higgsfield.

## Що це змінює

- [[module-build-runpod-plan]] (свій Klein на RunPod) стає необов'язковим: FLUX Klein і Dev є на fal за $0.012/MP,
  свій GPU лишається лише заради ціни чи приватності промптів.
- Локальний ComfyUI на Mac Богдана лишається моделлю «для себе» у власних файлах.

## Чого чекаю від Богдана

У [[waiting]] з 2026-12-02: акаунт fal.ai і ключ (1Password і `.env`), домашній ключ чи BYOK, перші п'ять моделей,
стеля витрат і ціна для користувачів, чи потрібен Higgsfield, що робити з планом RunPod.

## Не перевірено

- Точні id Recraft і FLUX 3 Image на fal: у каталозі fal пошуком не підтверджено.
- Чи Figma Weave бере моделі саме з fal: каталог Weave потребує прив'язки акаунта.
- Ціни fal для FLUX.2 — зі старих сторінок.

Джерела: [fal GPT Image 2.6](https://fal.ai/gpt-image-2.6), [fal GPT Image 2](https://fal.ai/models/openai/gpt-image-2),
[fal Nano Banana 2.1](https://fal.ai/models/google/nano-banana-2.1), [fal Ideogram V4.5](https://fal.ai/models/ideogram/v4.5/api),
[fal FLUX.2 pro](https://fal.ai/models/fal-ai/flux-2-pro), [fal FLUX.2](https://fal.ai/flux-2),
[fal FLUX API guide](https://fal.ai/learn/tools/flux-image-generation-api), [Higgsfield API](https://docs.higgsfield.ai/docs),
[Higgsfield FAQ](https://docs.higgsfield.ai/docs/help/faq),
[OpenAI images](https://developers.openai.com/api/reference/resources/images/methods/generate/); Vercel AI Gateway — живий
каталог через MCP 2026-12-02.
