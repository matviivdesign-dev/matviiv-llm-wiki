# 2026-11-16 — module.build: три сцени Spline у main і на проді

Богдан: «коміт пуш і викочуй». Потім, коли SSH не пустив (1Password був заблокований, «communication with agent
failed»), — «що далі?», і після мого фонового очікування — «роби».

- Перед пушем: у гілку `feat/3d-spline-look` влито свіжий `origin/main` (16 комітів лендингу), merge `d0c09e62`.
  Lint чистий, тести моделі й застосунку 945/945, typecheck — лише дві старі помилки в тестах (`scene3d.test.ts`
  дубль `Scenes`, `comments.test.ts:457`), локальна збірка ок.
- Запушено `5d7b8156..d0c09e62` у `main`.
- Сервер за README (скрипт `/root/deploy-3d-scenes.sh`, журнал `/root/deploy-3d-scenes.log`): резервна копія, pull,
  `npm ci`, render-wasm, збірка («usage events on», source maps у Sentry), міграції `{"applied":30,"pending":0}`,
  перезапуск. Сервер на `d0c09e6`, служба `active`, `app.module.build/login` і `module.build` — 200, нові рецепти
  агенту є у зібраних файлах. Секретів у журналі нема (перевірено пошуком).
- Mac-застосунок не перевипускав (`desktop/` не мінявся). На проді руками не пробував.
