# Фінальні регресії release/security/shutdown — 2026-10-17

Доповнення до `2026-10-17-module-build-release-security-shutdown.md`, без зміни попереднього raw.
Той самий HEAD c520fb5 + локальне робоче дерево, Node 22.23.3.

- Після shutdown wiring повторено `npm run test:access:postgres`: 43 PASS, 97.81 s.
  Owned container a0fc27a09ba4, loopback 32807; runner прибрав тільки цей контейнер і його test volume.
- `npm run test:persistence:postgres`: 3 PASS, 2.54 s. Owned container 3997a7d04f5c, loopback 32808;
  runner прибрав тільки цей контейнер і його test volume. Реальних даних не видаляли.
- `npm run arch:docs -- --check`, `npm run lint`, `git diff --check` пройшли після останніх змін коду.
- У wiki перевірено frontmatter/source paths змінених сторінок, новий index entry ≤160 символів,
  `git diff --check`. Глобальний qmd індекс не оновлювали: історично update hooks торкаються іншої wiki;
  її Git/collection setup у цей scoped ingest не змінювали.
- Сигнали в main.ts з реальним HTTP/PostgreSQL досі не є частиною цих 46 PG тестів. Не плутати з
  child-process signal probes coordinator-а та Hocuspocus in-memory barrier test.
