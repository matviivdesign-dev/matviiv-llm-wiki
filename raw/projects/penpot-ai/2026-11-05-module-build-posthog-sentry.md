# 2026-11-05 — module.build: PostHog, записи сесій, Sentry

Сесія Claude Code в `~/module.build-next-replay` (гілка `feat/session-replay`), на проді 2026-11-05.
Коміти в `main`: `92cee35` (записи сесій), `3cee810` (Sentry), `19d97ad` (сорс-мапи, ще не на проді).

## Що з'ясовано

- PostHog у module.build налаштований з 2026-11-02 (`8904385`): лише події (сторінки й кліки з замаскованими текстами),
  без записів сесій, без cookies, людина = id акаунта.
- Ключ PostHog module.build (`phc_tmZw…`) був той самий, що на fluxoreal.com (клієнт Fluxo): обидва сайти писали в
  один проєкт. Це «Default project» (id 231218) єдиної org «module.build» в акаунті PostHog EU Богдана; безкоштовний
  план дозволяє 1 проєкт на org. У ньому було 500 записів сесій, усі з сайтів Fluxo.
- Записи сесій PostHog стартують лише з його remote config, а той у posthog-js вимикається разом із флагами
  (`advanced_disable_flags`). Запит флагів несе адресу першої сторінки, тобто токени `/s/…` та інвайтів.

## Рішення Богдана (у розмові)

- «вклчи запис сесій» → налаштування запису в коді (preload `_POSTHOG_REMOTE_CONFIG`), тексти на екрані показувати;
  поля вводу масковані, без canvas, консолі й мережі; id і токени в адресах/атрибутах вичищені.
- «відключи від мого акаунту posthog flux … видали всі записи flux»; після уточнень: Default project — лише
  module.build. Fluxo відключено: `NEXT_PUBLIC_POSTHOG_KEY` прибрано з Vercel `fluxoreal` (Production і Preview `poc`),
  прод передеплоєно з того самого коміту; 500 записів видалено (повторний список — 0).
- «давай налаштуємо sentry» → Sentry EU (de.sentry.io), org `home-z9u`, команда `home`, проєкти `module-build-app`
  і `module-build-server`. Створити їх через MCP вдалося лише після того, як Богдан увімкнув «Let Members Create Projects».

## Що зроблено й перевірено (2026-11-05)

- Прод `3cee810`: бекап перед деплоєм, ключі в `/etc/module.build-next/app.env` (`VITE_POSTHOG_KEY`, `VITE_SENTRY_DSN`)
  і `packages/server/.env` (`SENTRY_DSN`), копії `*.before-posthog-off`, `*.before-sentry`.
- Живий сайт: події й запис сесії з `module.build/login` у Default project; помилки браузера (MODULE-BUILD-APP-2) і
  сервера через справжній `onError` (MODULE-BUILD-SERVER-2, тег route `/__sentry-check/:token`, без токена). Тестові
  помилки закрито.
- Перша перевірка Sentry показала витік: адреси запитів до API (`/api/public/s/<код>`) несли токен; `routeOf` тепер
  чистить токени й email по всьому шляху. Email у звітах Sentry → `[email]`.
- PostHog: план free, без підписки й картки — списати нічого не може; за період 263/5 000 записів, 4 793 події.
- Sentry сам створив на кожен проєкт правило «Send a notification for high priority issues».
- Privacy (5 November 2026) перелічує записи екрана, звіти про помилки, PostHog і Sentry.

## Відкрите

- Сорс-мапи: код готовий (`19d97ad`), бракує org auth token Sentry (Богдан кладе в 1Password, сейф module.build).
- Чи повідомляти користувачів про запис екрана (Privacy обіцяє повідомляти про важливі зміни).
- Аналітика Fluxo зупинена; клієнту потрібен власний PostHog (план «Популярні товари» спирався на його pageviews).
- Названих подій і воронки в PostHog ще немає.
