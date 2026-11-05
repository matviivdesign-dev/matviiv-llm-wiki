# 2026-11-05 — Fluxo відключено від PostHog Богдана

Контекст: сесія Claude Code з налаштування аналітики module.build (особистий продукт Богдана).

- Сайт Fluxo (fluxoreal.com) писав у PostHog EU Богдана, у «Default project» org «module.build», з тим самим ключем
  (`phc_tmZw…`), що й module.build. У проєкті було 500 записів сесій, усі з сайтів Fluxo
  (482 fluxoreal.com, 3 fluxoreal-frontend.vercel.app, 2 127.0.0.1:3100, 13 без адреси).
- Рішення Богдана в розмові: Default project — лише module.build; відключити Fluxo; видалити всі записи сесій Fluxo.
- Зроблено 2026-11-05: `NEXT_PUBLIC_POSTHOG_KEY` видалено у Vercel-проєкті `fluxoreal` (ddd-agency) з Production і
  Preview (гілка `poc`); прод передеплоєно з того самого деплою (`fluxoreal-7o5hr35az` → `fluxoreal-3zhgg2zws`, аліас
  fluxoreal.com). Перевірено: ключа PostHog немає в бандлах fluxoreal.com і fluxoreal-front.vercel.app, обидва 200.
  `NEXT_PUBLIC_POSTHOG_HOST` лишився; без ключа код аналітики (`src/lib/analytics.ts`) нічого не робить.
- Записи: 500 видалено через PostHog API (bulk_delete), повторний список — 0. Події Fluxo в історії проєкту лишились.
- Наслідок: у Fluxo тепер немає аналітики PostHog (воронка POC, лічильник переглядів для «Популярних товарів», опитування).
  Банер згоди досі може згадувати PostHog. Для аналітики потрібен окремий PostHog (акаунт клієнта чи агенції).
