# Продовжити архітектурний план — 2026-10-17

Богдан після результату release/security/config/shutdown: «продовжуй».
Після початку наступного full-stack зрізу: «коли завершиши це бери наступні задачі поки не завершиши все».

Порядок: справжній браузер + production composition + owned PostgreSQL; далі readiness/operational
перевірки, versioned migration/rollback, backup/restore та решта локального reliability plan.
Робити послідовно без повторних команд. Це не розширює дозвіл на push, PR, live deploy, paid infra,
зміну production даних або мовчазний вибір offline-conflict/SLO політики. Поточна черга у
`module.build-next/docs/architecture/release-readiness.md`. Не плутати з продуктовим parity track.

Full-stack критерій: signup/login через UI, UI edit → DB commit, новий сервер і чистий browser context
читають той самий документ; чужий tenant і revoked DB session відхиляються. Без auth/HTTP/store mocks.
Стенд використовує лише контейнер із перевіреним run label, loopback binding та окремі data directories.
Versioned migration replay цей перший browser зріз ще не доводить.
