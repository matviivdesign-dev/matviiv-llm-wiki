# 2026-11-05 — які моделі генерації картинок можна додати в module.build

Контекст: після розрахунку [вартості FLUX](2026-11-05-flux-serverless-cost-research.md) Богдан спитав дослівно:
«які моделі для генерції картинок ми можемо імплементувати?». Перевірено 05.11.

## Ліцензії з Hugging Face API (поле `cardData.license`)

| Модель | Ліцензія |
|---|---|
| black-forest-labs/FLUX.2-klein-4B | apache-2.0 |
| black-forest-labs/FLUX.1-schnell | apache-2.0 |
| Tongyi-MAI/Z-Image-Turbo | apache-2.0 |
| Qwen/Qwen-Image-2512 | apache-2.0 |
| Qwen/Qwen-Image-Edit-2511 | apache-2.0 |
| Qwen/Qwen-Image-Layered | apache-2.0 |
| HiDream-ai/HiDream-O1-Image | mit |
| zai-org/GLM-Image | mit |
| inclusionAI/Ming-Image-0.1-Design | mit |
| baidu/ERNIE-Image | apache-2.0 |
| lodestones/Chroma1-HD | apache-2.0 |
| stabilityai/stable-diffusion-xl-base-1.0 | openrail++ |
| ZhengPeng7/BiRefNet | mit |
| black-forest-labs/flux-3-image-klein | flux-kommunity-license, gated=auto |
| stabilityai/stable-diffusion-3.5-large | stabilityai-ai-community |
| black-forest-labs/FLUX.2-klein-9B | flux-non-commercial-license |
| black-forest-labs/FLUX.2-dev | flux-non-commercial-license |
| Qwen/Qwen-Image-2.1 | qwen-research |
| tencent/HunyuanImage-3.0 | tencent-hunyuan-community |
| briaai/RMBG-2.0 | bria-rmbg-2.0 |

## FLUX 3 Image Klein

[Картка моделі](https://huggingface.co/black-forest-labs/flux-3-image-klein): FLUX Kommunity License v1.0. Безкоштовно: некомерційне використання і
«commercial output generation by Qualifying Users with less than US$5M in gross annualized revenue». «Its commercial-use exception is not blanket permission
for commercial fine-tuning or distribution». Інше — [платне ліцензування BFL](https://bfl.ai/licensing). Пік VRAM на B200, 1024², без upsampler: 31 GB BF16, 26 GB FP8, 25 GB NVFP4.
Редагування, до 10 референсів, текст → картинка, розкладка bounding-box. ComfyUI-файли в `flux-3-image-klein-comfy`: модель BF16 11,1 GB, NVFP4 5,3 GB, енкодер `qwen3vl_4b` BF16 8,9 GB.
Чи дозволяє ліцензія давати модель клієнтам усередині SaaS, не перевірено: LICENSE.md за gate (401), сторінки `bfl.ai/legal/flux-kommunity-license` немає (404).

## Інші факти про моделі

- Z-Image Turbo: [ComfyUI docs](https://docs.comfy.org/tutorials/image/z-image/z-image-turbo) — офіційний шаблон, «fits within 16GB VRAM consumer devices», 8 NFE.
- Qwen-Image-2512: [ComfyUI docs](https://docs.comfy.org/tutorials/image/qwen/qwen-image-2512) — офіційний шаблон, 50 кроків або 4 з Lightning LoRA; VRAM і час не вказані.
- Qwen-Image-Layered: [картка](https://huggingface.co/Qwen/Qwen-Image-Layered) — «a model capable of decomposing an image into multiple RGBA layers»; VRAM не вказано.
- [Огляд Pinggy, 06.10](https://pinggy.io/blog/best_free_open_source_ai_image_generators_to_self_host/), Elo Artificial Analysis Arena (стороннє): Qwen-Image-2.1 1035, Ideogram 4 1012, FLUX.2 dev 1000, Qwen-Image-2512 999,
  Ming 0.1 Design 997, HiDream-O1 981, Z-Image Turbo 941, ERNIE 912, SD 3.5 Large 840. Ming: UI, інфографіка, постери, RGBA, перевірено лише на одному GPU 80 GB.
  ERNIE: 24 GB. Hunyuan 3.0: виключає EU, UK, South Korea, потрібно щонайменше три GPU 80 GB. Ideogram 4: Non-Commercial. FIBO: CC BY-NC 4.0. Krea 2: безкоштовно до $1M доходу на рік. SD 3.5: те саме.

## API, ціни

- OpenAI [guide](https://developers.openai.com/api/docs/guides/image-generation), 1024²: gpt-image-2 low $0,006, medium $0,053, high $0,211; gpt-image-1-mini $0,005 / $0,011 / $0,036. Той самий гайд уже називає 2.5 і 2.6 Sunburst/Flare; їхні ціни не прочитано.
- Google [pricing](https://aistudio.google.com/docs/pricing), 1K: gemini-nano-banana-2.1 $0,0336; gemini-3.1-flash-lite-image $0,0336; gemini-3.1-flash-image $0,067; gemini-3-pro-image $0,134.
- Recraft [pricing](https://www.recraft.ai/docs/api-reference/pricing): V4 растр $0,04, вектор $0,08; Pro растр 2K $0,25, вектор $0,30.
- [fal pricing](https://fal.ai/pricing): Seedream 5.0 Pro $0,0675; Seedream 4.5 $0,04; Z-Image Turbo $0,005/MP; FLUX.2 $0,012/MP; FLUX 2 Flash $0,005/MP; FLUX 3 Image Edit $0,048/MP; Nano Banana 2 $0,08.

## Код і суміжні ліцензії

`~/module.build-next`, origin/main `7ff38ff`, `packages/server/src/flow.ts`: Remove background — `BiRefNet.safetensors` (рядок 100), Upscale — `4x-UltraSharp.pth` (рядок 114).
[OpenModelDB](https://openmodeldb.info/models/4x-UltraSharp): 4x-UltraSharp — CC-BY-NC-SA-4.0 (NC = некомерційна). Код Real-ESRGAN — BSD-3-Clause (GitHub API); ліцензію самих ваг і якість порівняно з UltraSharp не перевірено.
