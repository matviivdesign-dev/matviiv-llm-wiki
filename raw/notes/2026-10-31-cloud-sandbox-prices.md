# 2026-10-31 — Ціни хмарних пісочниць для коду проектів (зібрано з офіційних сторінок цін)

## Що спитав Богдан (дослівно)

> Vercel Sandbox  - я підзрюю дорогий. чи є якісь дешевші альтернативи?

## Ціни (зчитано 2026-10-31; без ПДВ)

- Vercel Sandbox (https://vercel.com/docs/vercel-sandbox/pricing, оновлено 2026-09-10), Pro, регіон iad1: активний
  CPU $0.128/год (лише коли працює), пам'ять $0.0212/ГБ·год (весь час роботи), $20 кредиту на місяць у Pro.
- E2B (https://e2b.dev/pricing): vCPU $0.000014/с (≈ $0.0504/год), RAM $0.0000045/ГіБ·с (≈ $0.0162/год); рахується
  виділене, а не використане. Hobby: $0 і разово $100 кредиту, сесія до 1 год. Pro: $150 на місяць + використання.
- Daytona (https://www.daytona.io/pricing): vCPU $0.0504/год, пам'ять $0.0162/ГіБ·год, диск $0.000108/ГіБ·год
  (5 ГіБ безкоштовно), посекундно; $200 безкоштовного кредиту.
- Cloudflare Containers (https://developers.cloudflare.com/containers/pricing/): план Workers Paid $5/міс включає
  25 ГіБ·год пам'яті і 375 vCPU-хв; далі пам'ять $0.0000025/ГіБ·с (≈ $0.009/год), CPU $0.000020/vCPU·с лише активний
  (≈ $0.072/год), диск $0.00000007/ГБ·с. Розміри: standard-1 ½ vCPU / 4 ГіБ, standard-3 2 vCPU / 8 ГіБ. Диск
  ефемерний: «When a Container instance goes to sleep, the next time it starts, it uses a fresh disk from the
  container image» (https://developers.cloudflare.com/containers/platform-details/); зберігати — знімки або FUSE до R2.
- Fly.io Machines (https://docs.fly.io/about/pricing): shared-cpu-2x 2 ГБ $13.39/міс безперервно, кожен ГБ RAM понад
  це $6/міс; посекундно лише поки працює; зупинена — лише rootfs $0.15/ГБ·міс; volume $0.15/ГБ·міс. Без
  безкоштовного рівня.
- Hetzner Cloud (https://www.hetzner.com/cloud/regular-performance/), ЄС: CPX22 2 vCPU / 4 ГБ / 80 ГБ — €19.99/міс
  (€0.032/год); CPX32 4 vCPU / 8 ГБ — €35.99/міс. Сторінка 2026-10-31 позначала ці сервери «currently unavailable»;
  дешевша лінія Cost-Optimized (від €5.99) — «Currently not available».

## Розрахунок на пісочницю 2 vCPU + 4 ГБ, процесор зайнятий ~10 %

- Vercel ≈ $0.11/год; E2B і Daytona ≈ $0.17/год (CPU рахують увесь час); Cloudflare ≈ $0.04/год (½ vCPU, 4 ГіБ) або
  ≈ $0.09/год (2 vCPU, 8 ГіБ) + $5/міс плану; Fly ≈ $0.035/год (shared-cpu-2x + 2 ГБ RAM = $25.39/міс ÷ 720 год);
  Hetzner €19.99/міс за весь сервер, на ньому кілька проектів одночасно.
- 3 год/день × 22 дні = 66 год/міс: Vercel ≈ $7, E2B/Daytona ≈ $11, Cloudflare ≈ $3–6 + $5, Fly ≈ $2.3 + диск.
