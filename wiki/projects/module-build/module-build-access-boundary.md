---
type: project
title: "module.build-next — доступ через HTTP і WebSocket"
created: 2026-10-13
updated: 2026-10-13
status: active
sources:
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

## Стан

У роботі, результатів ще немає. Негативні та позитивні тести справжніх auth/HTTP/WS/DB у відокремленому
harness, без користувацьких акаунтів чи даних; потім чиста копія коміту й попередні regression checks.

## Межі

Це admission/request checks, не миттєве відкликання відкритих WS subscriptions і не повний security audit.
Конкурентне membership check+write, public assets, production hardening та operational gates — окремі зрізи.
Product/offline/NFR рішення — [[waiting]].
