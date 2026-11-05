# 2026-11-05 — скільки коштує FLUX на сервері для module.build

Контекст: Богдан спитав дослівно: «скільки буде коштувати рохгорнути наприклад на сервері flux модель для генерації
зображень у module build», а поки йшов пошук уточнив: «але не постійно а напиклад конкретно коли працює модель».
Ціни перевірено 05.11 на сторінках провайдерів, усе без ПДВ.

## Код (`~/module.build-next`, origin/main `7ff38ff`)

- `packages/server/src/flow.ts:1`: ноди Nodes працюють через ComfyUI «on this Mac»; модель `flux-2-klein-4b.safetensors`.
- `packages/server/src/config.ts:57`: адреса задається `COMFY_URL`, типово `http://127.0.0.1:8188`.
- `flow.ts` говорить протоколом ComfyUI (`/prompt`, `/history`, `/upload/image`, `/view`).
- Картинки лишаються на сервері застосунку: `FLOW_DIR/<file>/<id>.png` (коментар у шапці `flow.ts`).
- Налаштування `COMFY_URL` на production не перевірялось.

## Ліцензія

[BFL, блог про Klein](https://bfl.ai/blog/flux2-klein-towards-interactive-visual-intelligence):
Klein 4B і Base 4B — Apache 2.0; Klein 9B і Base 9B — FLUX NCL (некомерційна). 4B «fits in ~13GB VRAM (RTX 3090/4070 and above)».
[BFL pricing](https://bfl.ai/pricing): self-hosted тарифи Builder (FLUX 3 Image Klein, FLUX.2 klein; 10K images/month),
Platform (+ klein 9B, FLUX.2 dev; 100K images/month); цін на сторінці немає.
[Toolworthy](https://www.toolworthy.ai/tool/flux-2) називає $1999/month за комерційний dev; це стороннє джерело, у BFL не підтверджено.

## Оплата лише за роботу

[RunPod pricing](https://www.runpod.io/pricing), serverless, list price за годину: 16GB $0,58; 24GB (L4, A5000, 3090) $0,75;
24GB PRO (4090) $1,34; 32GB PRO (5090) $1,79.

[RunPod docs](https://docs.runpod.io/serverless/pricing): оплачується cold start (від старту воркера до готовності handler,
переважно завантаження моделі), виконання й idle timeout (типово до 5 с), округлення вгору до секунди. Pull образу не оплачується.
Flex-воркер у стані Idle не тарифікується, active-воркер працює 24/7. Network volume $0,07/GB/month до 1 TB, container disk ≈ $0,10/GB/month.
Типовий ліміт витрат $80/год на акаунт.

[Modal pricing](https://modal.com/pricing), за секунду: L4 $0,000222; A10 $0,000306; L40S $0,000542; ядро CPU $0,0000131; GiB RAM $0,00000222.
Кредити: Starter $30/month, Team $100/month. Контейнер типово живе 60 с після останнього запиту (налаштовується), цей час оплачується.
Чи можна використовувати Starter комерційно, не перевірено.

## Постійний сервер (для порівняння)

[Hetzner GPU matrix](https://www.hetzner.com/dedicated-rootserver/matrix-gpu/): GEX45, RTX PRO 4000 Blackwell SFF 24 GB, €214/month + €209 установка,
лише Helsinki. Далі GEX63 €999. GEX44 у переліку на 05.11 немає.
RunPod on-demand RTX 4090: Secure $0,89/год, Community $0,34/год.

## Готовий API

BFL Klein 4B $0,014 за картинку — запис у [[module-build-setup]] і стороння стаття; на сторінках BFL 05.11 цифру прочитати не вдалось (порожні комірки таблиць).

## Припущення для розрахунку (не виміряно)

- Клас RunPod 24GB: $0,75/3600 = $0,000208/с.
- Одна картинка 1024² — 4 с. Холодний старт — 30 с. Idle — типові 5 с.
- Модель, текстовий енкодер і VAE разом ≈ 20 GB на network volume: $1,40/month.
- Курс ≈ $1,15 за €1; PNG ≈ 1,5 MB.
- Modal: 4 ядра CPU + 32 GiB RAM = $0,000345/с.

## Розрахунок

- RunPod, воркер уже прогрітий: 4 с = $0,0008. Холодний: 39 с = $0,0081.
- Modal: $0,0014 / $0,0135; $30 кредитів ≈ 2200 холодних картинок.

| Картинок на місяць | RunPod (прогрітий – холодний) | BFL API |
|---:|---:|---:|
| 1000 | $1–8 | $14 |
| 10000 | $8–81 | $140 |
| 50000 | $42–406 | $700 |

Плюс ≈ $1,40/month за зберігання на RunPod. GEX45 ≈ $246/month: дешевший за BFL API від ~17,6 тис. картинок, за холодний RunPod — від ~30 тис.,
за прогрітий — від ~295 тис. на місяць.

Диск: 10000 картинок × 1,5 MB = 15 GB/month ≈ 500 MB/день. За таблицею [[2026-11-03-module-build-server-economics]] (300 MB/день — 14 днів,
1 GB/день — 8 днів) з нинішніми 30 бекапами поріг 20 % диска настане приблизно за 10–14 днів.
