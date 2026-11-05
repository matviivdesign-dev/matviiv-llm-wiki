# 2026-11-02 — module.build: викочено Privacy/Terms, спільну кімнату ADE і Mac-апку 1.2.4

Ніч на 2026-11-02 (~04:30–04:45, час сервера 02:33–02:39 UTC). Богдан: «паралельна сесія все закінчила. тому коміт
пуш і деплой + зафіксуй все у wiki».

## Що зроблено

- Гілка `release/2026-11-02` від локального `main` (`c6fa661`, коміти паралельної сесії: шрифти, Share, колір P3,
  глобальна адмінка) + `feat/legal-pages`, `feat/desktop-signing`, `feat/workspace-presence`. Конфлікти лише в
  імпортах `main.tsx`, `Workspace.tsx` і рядках `uk.ts` (взято обидві сторони). Додатково: `/privacy` і `/terms`
  відкриваються й на хості адмінки (форма входу посилається на них). Версія Mac-апки 1.2.4 і її нотатки (`d9817af`).
- Перевірки злитого коду: typecheck і lint чисто, unit 1050 + 1 skipped, access-PG 78/78.
- Push: `523c236..d9817af` у `main`; локальний `~/module.build-next` підтягнуто ff (чужа незакомічена правка
  `packages/model/src/penpot-import.ts` лишилась).
- Сервер: резервна копія `2026-11-02-023354` (success) → pull → npm ci → render-wasm → build:app → migrate
  (13 застосовано, 0 очікує) → restart. `/ready` ok; `/`, `/privacy`, `/terms`, `/login` — 200; у браузері Privacy і
  Terms малюються, під формою входу є посилання; `/api/ade/team-projects`, `/api/ade/pull-request` і потік
  присутності без входу — 401.
- Mac-апка 1.2.4: бінарник ADE з форку (`c653f289`) → `npm run dist` → підписано Developer ID (WD38T3837J),
  «notarization successful», `spctl` — «Notarized Developer ID», stapler ok; ADE всередині запускається і має Team
  projects і PR. На сервері `/var/www/module.build-downloads/`: .dmg, .zip і blockmap, sha512 і розміри звірено,
  `latest-mac.yml` (version 1.2.4) — останнім. `https://module.build/download/latest-mac.yml` віддає 1.2.4.

## Що лишилось

- Перший підписаний реліз: macOS може раз попросити доступ до «module.build Safe Storage» — треба Always Allow,
  інакше апка може розлогінити.
- Глобальна адмінка (з паралельної сесії) задеплоєна, але вимкнена: потрібні A-запис `admin` у DNS, `ADMIN_ORIGIN` і
  `AI_ADMINS` у `.env` сервера, сайт адмінки в Caddy.
- Наживо ще не перевірено: Team projects з живим простором, PR на справжньому репозиторії агенції, потік присутності
  через Caddy з увійденою сесією.
- Форк ThinkRail без remote — коміти лише локально (`module-build`, `c653f289`).
