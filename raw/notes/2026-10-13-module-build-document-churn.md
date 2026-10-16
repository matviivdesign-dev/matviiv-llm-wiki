# module.build — one-server document churn and reconnect attribution

2026-10-13. Богдан: «Давай» після пропозиції перевірити довгу роботу одного сервера та причину
повільнішого reconnect. Продовження локальної роботи після `d6ef1c2`; без push/PR/deploy/live DB.

## План до коду: MB-LIFECYCLE-002

- Bounded synthetic document churn на одному createDocumentServer: послідовне відкриття/редагування/
  save/закриття та повторне завантаження збережених файлів, різні file IDs, інший активний файл не страждає.
  Перевірити natural unload після останнього клієнта, не маскувати його server.destroy на кожному циклі.
- Після циклів рахувати Y.Doc/provider/socket/server objects відносно baseline активного сервера;
  heap/RSS — спостереження, не довільний CI threshold. GC лише на межах циклів. Не видавати короткий
  bounded stress за багатоденний soak, реальні DB/auth/WAN чи відсутність усіх можливих leaks.
- Окремо профілювати initial sync/reconnect у вже наявному workload: часові фази, CPU/GC; відрізнити
  витрати production checkpoint/save від fixture/verification/allocation overhead самого harness.
  Контрольоване порівняння однакових workloads, raw observations; без висновків із трьох медіан.
- Якщо підтвердиться runtime bug — failing regression, мінімальне виправлення, relevant PG/browser
  перевірки. Якщо причина у harness — виправити harness і явно позначити зміну методики; не називати
  це прискоренням production. Не змінювати storage semantics, sync/restore correctness, caps чи policy.
- Reusable diagnostic/checks, executable feature/AC, чистий exact commit, evidence у raw та wiki.
  Сторонні Sitemap edits, старий module.build, .env та приватні документи не чіпати.

Production workloads/SLO/resource budgets та offline conflict policy залишаються у wiki/waiting.md.
