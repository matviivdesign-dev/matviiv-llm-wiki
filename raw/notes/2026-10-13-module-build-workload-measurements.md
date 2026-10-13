# module.build — workload measurements before resource limits

Дата: 2026-10-13. Богдан: «Далі» після MB-RESTORE-003 (`aa5a522`) та пропозиції виміряти великі
документи/одночасних клієнтів. Це продовження дозволеної локальної реалізації, без push/deploy/live DB.

## Зріз до коду: MB-WORKLOAD-001

- Старий spikes/02-document/bench.mjs порівнює Yjs/Loro й читає ignored локальний Penpot sample.
  Зберегти його як історичний spike, не видавати за вимірювання чинного server restore/recovery.
- Новий відтворюваний стенд: детерміновані синтетичні прості фігури, без приватних файлів, .env,
  assets/WASM, external services чи нових залежностей. Чинні createDocumentServer,
  restoreLiveVersion, checkpointMerge і save receipts; реальні незалежні WS-клієнти на loopback.
- Quick profile: 1 000 фігур / 2 клієнти. Full: 1 000/2, 10 000/2, 10 000/8. Це тестові workloads,
  не погоджені продуктові ліміти. Auth/backup/document store — явно позначені in-memory fixtures;
  їх latency не є production HTTP/PostgreSQL/storage evidence.
- Вимірювати snapshot bytes/build/encode/load, sync, burst convergence, restore із queued writes,
  reconnect із checkpoint pair, explicit save, CPU/event-loop lag/process memory. Точні межі фаз
  описати в документації; same-process клієнти/сервер не дають server-only memory чи WAN latency.
- Warmup окремо від repeated measured samples; raw samples і count/min/median/max, без p95 із трьох
  запусків. Ізольовані дочірні процеси для профілів, bounded CLI inputs/time/heap для безпеки самого стенда.
  Результат містить revision/dirty status, fixture fingerprint, конфіг, runtime/hardware й evidence limits.
- Assertions: усі клієнти й stored state сходяться; backup містить pre-restore state; queued writes
  збережені; recovery pair має before/result; no-op reconnect не створює зайвих copies. Помилка чи timeout
  завершує команду ненульовим кодом, ніколи не перетворюється на «успішний» performance report.
- Спочатку негативні tests вимірювального коду й маленький WS smoke у default suite; повний профіль
  opt-in без flaky latency thresholds у CI. Architecture feature/AC, generated docs, команди й usage.
- Перевірити чистий точний коміт, зберегти результати й обмеження у raw/wiki. Production поведінку,
  conflict policy, queue limits/timeouts не змінювати лише на основі синтетичних чисел.

Далі після вимірювань: вибрати вузьке підтверджене bottleneck або запропонувати resource budgets із
даними. Погоджені workload/SLO й offline conflict policy лишаються у wiki/waiting.md; не вирішені цим кроком.
