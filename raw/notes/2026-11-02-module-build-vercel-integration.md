# 2026-11-02 — module.build: Vercel Integration створено і ввімкнено на проді

Контекст: сесія Claude Code, ~04:40–05:10 EET. Богдан створив інтеграцію в Vercel Integration Console за моєю
інструкцією, крок за кроком зі скрінами форми.

- Інтеграція в особистому акаунті Vercel Богдана. Name `module build` (Vercel не пускає крапку в назві), slug
  `module-build`; сторінка `vercel.com/integrations/module-build` відповідає 200, title «module build for Vercel».
- Redirect URL `https://module.build/api/integrations/vercel/callback`. Scopes: Integration Configuration, Deployments,
  Projects — Read/Write; Teams, Current User — Read; решта None. Webhook, Configuration, Import Resource URL — порожні.
- Visibility **Unlisted**: Vercel пише «hidden from search and browse, but anyone with a direct link can still access
  and install it» — будь-яка агенція ставить через «Підключити Vercel». Public відкладено: нема скриньки
  hello@module.build, тексти Terms/Privacy юрист не бачив. Private — лише до 5 команд, не підходить.
- Картинки: лого 512 — нове «Block cut» M на `#19191c`; перша Feature-картинка 1920×1080 була зі старим брендом
  (синя, куб) — Богдан помітив («так в мене нове лого»), перемальовано: M + module.build шрифтом Geist на `#19191c`.
  `packages/app/public/link-preview.png` (24.10) імовірно теж старий — не перевіряв.
- Ключі в 1Password (сейф module.build): Богдан зберіг двома записами «Vercel / Client (Integration) ID» і
  «… Secret»; мій запис «Vercel Integration — module.build» має лише slug.
- Сервер: три змінні `VERCEL_*` дописано в `packages/server/.env` (через stdin, значення не друкувались), рестарт
  03:06 UTC, `/ready` 200, `readServerEnv` бачить `vercelIntegration` (slug module-build). Старий процес вийшов з
  кодом 1 через власний «shutdown timeout: http-and-maintenance» — новий піднявся нормально.
- На проді на той момент `8be314b` (паралельна сесія задеплоїла адмінку о 04:48 і 05:00 поверх `d9817af`).
- Не перевірено: живе натискання «Підключити Vercel» у налаштуваннях простору.
