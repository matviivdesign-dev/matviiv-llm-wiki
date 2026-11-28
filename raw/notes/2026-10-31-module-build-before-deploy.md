# 2026-10-31 — що потрібно module.build-next перед деплоєм на сервер: звірка з кодом

Питання Богдана дослівно: «що нам потрібно перед тим як деплоїти н сервер?» Читаю як деплой самого module.build
(не коду проектів ADE — його вирішено тримати на Mac, `raw/notes/2026-10-31-code-stays-on-mac.md`).

Звірено 2026-10-31 у `~/module.build-next` (`main` `5767dea`, 50 комітів попереду `origin/main`):

- CI (`gh run list`): останні три запушені коміти червоні — `7ab594d` (22.10), `edf22f3` (28.10), `1a2707c` (29.10);
  останній зелений `c3bfbf3` (14.10). На `1a2707c`: `security` пройшов; `check` — 4 з 999 тестів упали
  (architecture/schema-separation, application-edits, media-inventory, checkpoint-reuse-benchmark; тайм-аути 5 с і
  30 с та одна перевірка бенчмарка); `ui` і `fullstack` упали (у fullstack — ECONNREFUSED до тестового сервера).
- Реєстрація лише за запрошенням (`packages/server/src/auth.ts`, INVITATION_REQUIRED); скрипта створити першого
  власника на порожньому сервері нема (`docs/architecture/release-readiness.md`: «first-owner provisioning … remain open»).
- Файли розгортання: є `docker-compose.yaml` лише для dev-Postgres (пароль modulebuild, порт 127.0.0.1:5433) і
  `scripts/systemd/module-build-backup.{service,timer}`. Сервісу, що запускає сам сервер, проксі з HTTPS і
  бойового compose нема. README: «This does not validate public TLS, proxy trust, migrations or backup readiness»;
  «Restrict operational endpoints at the deployment proxy» (/health, /ready).
- Обов'язкові змінні в production (README): `DATABASE_URL`, `APP_ORIGIN`, `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`
  (≥ 32 символи; він же запечатує командні ключі Claude). Пошта — Resend через SMTP, потрібен перевірений домен.
  Бекап — Storage Box + age-ключ (README «Backups»), перший drill після налаштування.
- Міграції: `scripts/migrate.ts`, MB-MIGRATION-001; бойовий сервер лише міграціями.
- Міст Claude Code / Blender: застосунок підключається до `ws://127.0.0.1:9003/ws` (`packages/app/src/agent/bridge.ts`);
  як це поводиться зі сторінки https у різних браузерах — не перевірено.
- `release-readiness.md`: навантаження й SLO не заміряні, моніторингу й алертів нема, кілька серверів не планувались.
- Відкриті питання Богдану з раніше: сервер Hetzner і домен (з 2026-10-09), домен для пошти (з 2026-10-29), Storage
  Box замовити (з 2026-10-29), push.
