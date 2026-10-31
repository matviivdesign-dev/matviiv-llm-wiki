# 2026-10-31 — module.build: Claude по підписці з https://module.build

Богдан (зареєструвався на https://module.build): «добре я зареєструвався і як мені підключити клода до моєї апки
або до мого сайту». На скриншоті чат агента з «Opus 5.5» і підказкою «The Claude Code bridge is not running on this
computer: `npm run dev:bridge` in module.build-next, then send again.»

Що з'ясовано (2026-10-31):
- На сервері нема ключа воркспейсу, тому чат сам обрав «Claude Code on this computer» (підписка через міст :9003).
- Міст працював, але приймав з'єднання лише від `http://localhost:5173`; з'єднання з https://module.build він
  відхиляв («rejected a socket from origin https://module.build»).
- Chromium 153 (Playwright) без дозволу на доступ до локальної мережі блокує з'єднання ще до мосту. У Chrome чи Arc
  сайт спершу попросить дозвіл. Electron 44 (Chromium 152) у застосунку для Mac пропускає без запиту.

Зроблено: міст за замовчуванням приймає https://module.build (`~/module.build-next`, коміт `f90a2bc`, не запушено на
2026-10-31). Перевірено: сторінка https://module.build у Chromium з дозволом і приховане вікно Electron отримують
`welcome` від мосту.

Три способи підключити Claude (налаштування агента, іконка повзунків у шапці чату):
- «Claude Code on this computer»: підписка, без API-ключа; на Mac має працювати `npm run dev:bridge` у module.build-next.
- «My own API key»: власний ключ з console.anthropic.com, оплата за токени, ключ запечатаний на сервері.
- «Workspace key through the server»: ключ воркспейсу, який ставить адмін; ним користуються редактори.
