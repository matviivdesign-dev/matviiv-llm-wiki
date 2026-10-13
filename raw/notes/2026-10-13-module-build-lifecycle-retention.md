# module.build — lifecycle retention diagnosis before changes

Дата: 2026-10-13. Богдан: «Роби далі» після MB-WORKLOAD-001 (`d17d12a`) і пропозиції
дослідити heap після cleanup. Локальна робота у module.build-next, без push/deploy/live DB.

## Зріз до коду: MB-LIFECYCLE-001

- Відтворити повторні synthetic 1k/10k document/server/client lifecycles в одному процесі;
  чинні loopback WS, restore/checkpoint/save assertions. Обмежити heap, повтори й час.
- Зібрати heap/retaining-path evidence: відрізнити тимчасові allocations, instrumentation,
  transport timers/listeners, серверні ресурси й Yjs. Після GC heap сам по собі не доводить leak.
- Не торкатися старого module.build, .env, приватних документів, live app чи чужих Sitemap edits.
  Heap snapshots лише synthetic isolated процесів, не production/user process.
- Після підтвердження причини: вузький regression, що падає на baseline, мінімальне виправлення
  власника ресурсу; без dependency upgrades, збільшення heap cap або ослаблення correctness.
- Додати перевірюваний lifecycle contract/AC та відтворювану bounded diagnostic команду за потреби.
  Не ставити flaky загальний memory threshold у CI; перевіряти конкретне звільнення ресурсів.
- Перевірити чистий точний commit, основні tests/type/arch/docs і релевантні transport/browser/PG
  регресії; повторити workloads. Записати до/після, limits та наступний крок у raw і canonical wiki.
- Якщо причина лише в harness — виправити harness, не називати це production leak fix. Якщо ще
  не доведена — зберегти діагностичні докази й чесно залишити відкритою, без спекулятивної зміни.

Production SLO/resource budgets, offline conflict policy та release/restore drills залишаються
окремими питаннями у wiki/waiting.md. Цей зріз не обирає їх автоматично.
