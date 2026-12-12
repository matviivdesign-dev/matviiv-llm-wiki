# module.build: «GitHub: Rate Limit Exceeded» у New project — 2026-12-12

Богдан надіслав скрін з чужого Mac (ADE, вікно New project, увімкнено «Create a GitHub repository»): червоне
«GitHub: Rate Limit Exceeded». Дослівно: «що це таке», потім процитував пропозицію асистента «замість сирого
„GitHub: Rate Limit Exceeded" писати зрозуміло» — прочитано як «зроби».

Це слова самого GitHub: сервер (`packages/server/src/integrations.ts`, `answer()`) показував їх як є. Який саме ліміт
GitHub спрацював і на якому кроці — невідомо, журнал проду не читався.

## Зроблено (гілка `fix/github-rate-limit`, коміт `c61e7940`, worktree `~/module.build-next-ghlimit`, база `975b32e5`)

Відповідь про ліміт (429, або 403 зі словами «rate limit» чи без залишку запитів) від GitHub і Vercel тепер дає
«GitHub isn't taking more requests right now. Try again in a few minutes.» Тест на розпізнавання доданий, тести файлу
зелені (11). У застосунку не перевірено; блокування повторного натискання Create не робилось. Лише сервер: викочується
вебом, без релізу Mac-апки.
