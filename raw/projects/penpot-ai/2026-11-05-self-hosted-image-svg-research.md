# 2026-11-05 — своя генерація картинок і SVG для module.build

Контекст: після огляду [моделей картинок](2026-11-05-image-models-research.md) Богдан написав дослівно:
«я би хотів в себе на сервері розгорнути ai для генерації зображень і aiv для роботи з svg». «aiv» читаю як опечатку в «ai».
Раніше в цій самій розмові: «але не постійно а напиклад конкретно коли працює модель». Перевірено 05.11.

## Код (`~/module.build-next`, origin/main `7ff38ff`)

- `packages/model/src/svg-import.ts`: `importSvg`, `parseSvg`, `svgToLayers`; межа `SVG_LAYER_LIMIT = 20_000` (рядок 839), понад неї `SvgTooBig`.
- `packages/app/src/agent/tools.ts:1048`: агент має операцію `svg`; `tools.ts:878` перетворює розмітку на шари. Агент працює на Claude.
- `packages/app/src/workspace/Canvas.tsx:3189`: вставка SVG теж іде через `svgToLayers`.

## Моделі для SVG

- **VTracer** ([GitHub](https://github.com/visioncortex/vtracer)): без AI, картинка → SVG; MIT, push 22.10.2026. Кольорові картинки, line art, фото. npm `@visioncortex/vtracer@1.0.0-alpha.4`, WebAssembly без native-залежностей, версія alpha.
- **OmniSVG** ([GitHub](https://github.com/OmniSVG/OmniSVG)): текст → SVG і картинка → SVG; редагування не згадане. Hugging Face: apache-2.0. Датасет MMSVG — CC BY-NC-SA 4.0.
  1.1_4B: 7,69 GB, 17G GPU; 1.1_8B: 17,2 GB, 26G GPU. Час на 256 / 1024 / 4096 токенів (4B): 4,08 / 18,07 / 82,70 с; GPU не названо.
  [VecGlypher](https://arxiv.org/pdf/2602.21461): особливо слабкі результати на гліфах.
- **InternSVG-8B** ([картка](https://huggingface.co/InternSVG/InternSVG-8B), [стаття](https://arxiv.org/abs/2510.11341v2), ICLR 2026): розуміння, редагування, генерація SVG. Apache-2.0, ваги 15,9 GB, VRAM не вказано, запуск через LMDeploy.
  Твердження про перевагу над іншими — від авторів, без чисел в анотації. Завантажень на HF 283.
- **StarVector 1B** ([картка](https://huggingface.co/starvector/starvector-1b-im2svg)): картинка → SVG; Apache 2.0, 5,1 GB; іконки, логотипи, діаграми, «will not work for natural images or illustrations». [Стаття 2026](https://arxiv.org/pdf/2602.21461): текст → SVG не опубліковано.
- **Qwen3.6-27B** (Apache-2.0): загальна LLM, SVG як текст; GGUF Q4_K_M 16,8 GB, Q8 28,6 GB. Порівняння саме на SVG не знайдено.
- [SVGenius, 06.2025](https://arxiv.org/abs/2506.03139): закриті моделі кращі за відкриті на SVG; дані старі.

## Де запускати

- Нинішній VPS 2 vCPU / 4 GB без GPU ([[2026-11-03-module-build-server-economics]]): GPU-модель не запуститься; VTracer не потребує GPU.
- [Hetzner GPU](https://www.hetzner.com/dedicated-rootserver/matrix-gpu/): лише місячна оплата. GEX45 24 GB €214 + €209; GEX63 96 GB €999 + €999. Klein 4B (~13 GB) + OmniSVG 4B (17 GB) разом 30 GB > 24 GB.
- [RunPod serverless](https://www.runpod.io/pricing): 24 GB $0,75/год; холостий flex-воркер не тарифікується.

## Розрахунок (припущення, не виміряно)

Клас 24 GB. Холодний старт 30 с і 5 с очікування, як у [розрахунку FLUX](2026-11-05-flux-serverless-cost-research.md). Час OmniSVG 4B з README на невідомому GPU. Файли OmniSVG + базова модель ≈ 16 GB = $1,12/month.

- SVG, 256 токенів: прогрітий $0,0009, холодний $0,0081. 4096 токенів: $0,0172 / $0,0245.
- 1000 SVG на місяць: $9–26 разом зі зберіганням. 1000 картинок: $4–10. Разом ≈ $13–35.
