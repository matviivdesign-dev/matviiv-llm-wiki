---
type: answer
title: "module.build: які моделі картинок можна додати"
created: 2026-11-05
updated: 2026-11-05
sources:
  - raw/projects/penpot-ai/2026-11-05-image-models-research.md
tags: [module-build, flux, image-models, licensing]
---
# module.build — які моделі генерації картинок можна додати

Богдан: «які моделі для генерції картинок ми можемо імплементувати?»
Для [[module-build]] і [[module-build-flow]]; [ліцензії, ціни й код](../../raw/projects/penpot-ai/2026-11-05-image-models-research.md). Вартість запуску — [[2026-11-05-module-build-flux-cost]].

**Для продажу без доплат підходять Klein 4B, Z-Image Turbo, Qwen-Image-2512 (із Edit і Layered) та HiDream-O1. Через API — Recraft V4, Nano Banana 2.1, GPT Image 2, Seedream, FLUX 3.**
Перевірено 05.11. Ліцензії — поле Hugging Face, не юридичний висновок.

## Свій запуск, комерційно безкоштовно

| Модель | Ліцензія | Навіщо | GPU |
|---|---|---|---|
| FLUX.2 Klein 4B | Apache 2.0 | генерація й редагування; вже в Nodes | ~13 ГБ |
| Z-Image Turbo | Apache 2.0 | швидкі чернетки | 16 ГБ |
| Qwen-Image-2512 | Apache 2.0 | люди, текст на постерах | не вказано |
| Qwen-Image-Edit-2511 | Apache 2.0 | редагування словами | не вказано |
| Qwen-Image-Layered | Apache 2.0 | картинка → RGBA-шари, для дизайн-інструмента | не вказано |
| HiDream-O1-Image | MIT | висока оцінка в Arena | не вказано |

## Свій запуск з умовами

- **FLUX 3 Image Klein** — безкоштовно при доході до $5M на рік, але картка говорить про генерацію результатів, а не про сервіс для клієнтів. Текст ліцензії за gate, не прочитано. Пік 25–31 ГБ.
- **Ming-Image-0.1-Design** — MIT, UI і постери, але перевірено лише на GPU 80 ГБ. Поки задорого.
- **SD 3.5, Krea 2** — безкоштовно до $1M доходу на рік.

## Для продукту не можна без окремої угоди

FLUX.2 Klein 9B і dev, Qwen-Image-2.1, Ideogram 4, FIBO — некомерційні. HunyuanImage 3.0 виключає EU, UK і South Korea.

## Лише API, оплата за картинку

| Модель | Ціна | Навіщо |
|---|---|---|
| Recraft V4 | $0,04 растр, $0,08 вектор | SVG-вектор для дизайну |
| Nano Banana 2.1 | $0,0336 за 1K | дешева якість від Google |
| GPT Image 2 | $0,006 / $0,053 / $0,211 | low / medium / high |
| Seedream 5.0 Pro | $0,0675 | через fal |
| FLUX 3 Image | $0,048/MP | через fal |

## Рекомендація

Лишити Klein 4B базовою. Найменший крок — один серверний бекенд на fal.ai: один ключ і перемикач моделі в ноді Image, без своїх GPU. Для дизайну першими додати Recraft V4 (вектор) і Qwen-Image-Layered (шари).
Перед вибором порівняти кілька моделей на своїх промптах: Elo з огляду стороннє. Наявність Layered і Recraft на fal не перевірена.

## Пастка в наявній ноді

Upscale використовує `4x-UltraSharp.pth`, ліцензія CC-BY-NC-SA-4.0 (некомерційна). Перед продажем замінити; питання в [[waiting]]. BiRefNet — MIT, з ним проблеми немає.

Нічого не додано в код; рішення немає.
