---
type: decision
title: module.build — ADE як спільна кімната (worktree завжди, main лише через PR)
created: 2026-11-02
updated: 2026-11-02
status: active
sources:
  - raw/notes/2026-11-02-module-build-ade-shared-room.md
  - raw/notes/2026-11-02-module-build-ade-team-projects.md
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
- **Стан (2026-11-02, ~04:20):** етапи 1–2 зроблено, не викочено: присутність і Team/Local projects з worktree
  `<ім'я>/<задача>` (module.build `da6c5e0` у `feat/workspace-presence`, форк `268e3ded`,
  [raw](../../raw/notes/2026-11-02-module-build-ade-team-projects.md)). Етап 3 (PR) — [[waiting]].
