---
type: decision
title: module.build — ADE як спільна кімната (worktree завжди, main лише через PR)
created: 2026-11-02
updated: 2026-11-02
status: active
sources:
  - raw/notes/2026-11-02-module-build-ade-shared-room.md
  - raw/notes/2026-11-02-module-build-ade-team-projects.md
  - raw/notes/2026-11-02-module-build-ade-pull-requests.md
  - raw/notes/2026-11-02-module-build-rollout-1-2-4.md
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
- **Стан (2026-11-02, ~04:45):** етапи 1–3 викочено — сервер `d9817af`, Mac-апка 1.2.4
  ([raw](../../raw/notes/2026-11-02-module-build-rollout-1-2-4.md)); наживо з командою ще не перевірено. Що увійшло: присутність, Team/Local projects з worktree
  `<ім'я>/<задача>` ([raw](../../raw/notes/2026-11-02-module-build-ade-team-projects.md)) і Open PR через GitHub App
  та hook проти push у main ([raw](../../raw/notes/2026-11-02-module-build-ade-pull-requests.md)); module.build `f298635`
  у `feat/workspace-presence`, форк `c653f289`. Дозвіл застосунку на PR — [[waiting]].
