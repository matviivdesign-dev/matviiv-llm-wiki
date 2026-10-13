---
type: project
title: "module.build-next — доступ через HTTP і WebSocket"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
  - raw/projects/penpot-ai/2026-10-13-access-boundary-implementation.md
  - raw/notes/2026-10-13-module-build-access-boundary.md
tags: [architecture, security, testing]
---
# module.build-next — доступ через HTTP і WebSocket

Зріз [[module-build-executable-architecture]] після [[module-build-safe-batches]], хаб [[module-build]].
Дозвіл «працюй далі», baseline `9efd444`; контракт `MB-ACCESS-001` записано перед кодом.

## Контракт

- Захищений HTTP request / новий WS admission перевіряє чинну DB session і доступ до файла.
- Чужі файли й versions недоступні; chat вимагає власника та чинного доступу до його файла.
- Невалідні IDs й чужий Origin відхиляються до доступу; no-store для захищених API responses.
- Чинні team members зберігають доступ. Нова RBAC-модель і public asset policy не вводяться.

## Результат (2026-10-13)

Реалізовано локально: `d8290d4`, після wiki-плану `54f22ab`. Докладні результати —
`raw/projects/penpot-ai/2026-10-13-access-boundary-implementation.md`.

- Fresh DB session на HTTP/new WS admission; кеш більше не обходить revoke/expiry. Chat перевіряє
  власника й чинний доступ до файла. Origin/UUID guards і no-store; team roles та public assets без змін.
- До виправлення: **9 failing checks із 14**, без fixture rate-limit помилок. Поточний набір — **15 tests**,
  включно з multiplexed WS denial та дозволеним HTTP restore → WS peers → durable save.
- Чиста копія exact commit: **393 основні + 15 access + 2 persistence PostgreSQL**, type/arch/docs — пройдені.
  Окремий local browser UI/AI/undo/save/reconnect — пройшов. 179 modules / 691 edges / 6 features, 2 exceptions.
- Тести використовують production composition, справжні cookies й одноразову БД; не live accounts.
  CI-команду додано; remote enforcement/push/deploy не виконувались. Паралельні Sitemap-зміни збережено.

## Наступний зріз

Active WS revocation: закриття вже відкритого доступу після revoke/expiry/membership removal.
Перед реалізацією — окремий контракт і поведінка незбережених локальних змін; рішення у [[waiting]].

## Межі

Це admission/request checks, не миттєве відкликання відкритих WS subscriptions і не повний security audit.
Конкурентне membership check+write, public assets, production hardening та operational gates — окремі зрізи.
Product/offline/NFR рішення — [[waiting]].
