---
type: decision
title: module.build — ADE як спільна кімната (worktree завжди, main лише через PR)
created: 2026-11-02
updated: 2026-11-02
status: active
sources:
  - raw/notes/2026-11-02-module-build-ade-shared-room.md
tags: [module-build, ade, team]
---

Рішення Богдана про командну роботу в ADE module.build ([raw](../../raw/notes/2026-11-02-module-build-ade-shared-room.md)),
частина [[module-build]].

- **Що:** ADE — спільна кімната простору: видно, хто на якому проекті (дизайн / код); у списку ADE — Team projects
  (проекти простору з кодом) і Local projects. Відкриття спільного проекту **завжди** створює worktree з гілкою
  `<ім'я>/<задача>`; у main — **лише через PR** у GitHub агенції.
- **Чому:** команда має бачити одне одного як у дизайн-файлі; двоє на одному проекті не заважають одне одному, main
  лишається чистим, рев'ю — у GitHub.
- **Очікую:** новий проект одного девелопера одразу видно всім; конфлікти — у PR, а не в робочих папках.
- **Стан (2026-11-02):** етап 1 (присутність) зроблено в гілці `feat/workspace-presence`, не викочено; етапи 2–3 —
  [[waiting]].
