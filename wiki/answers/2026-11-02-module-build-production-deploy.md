---
type: answer
title: "module.build: main запушено й production оновлено"
created: 2026-11-02
updated: 2026-11-02
sources:
  - raw/projects/penpot-ai/2026-11-02-module-build-production-deploy.md
tags: [module-build, deployment, migration]
---
# module.build — production деплой

Богдан: «Ти в майн все пуш і заливай». [Джерело сесії](../../raw/projects/penpot-ai/2026-11-02-module-build-production-deploy.md);
попередня репетиція: [[2026-11-02-module-build-deploy-rehearsal]].

`main`, `fix/audit-access-and-data` та production мають **`bd8ecc5`**; runtime зі збірки `033f993`,
фінальний коміт лише документує результат. Пуш звичайний, без force; локальна робоча гілка збережена.
[module.build](https://module.build) оновлено 02.11 о 19:54 UTC (21:54 Київ).

Перед перемиканням зупинено записи застосунку, зроблено й перевірено backup. Оновлено dependencies,
встановлено перевірену серверну збірку, міграцій **22 applied / 0 pending**, сервіс ready, без restart loop.
Перемикання зайняло близько 19 секунд. Попередні код/збірка й backup збережені для rollback.

Публічні smoke-перевірки: login/reload та invitation-only UI, без JS-помилок; WASM відповідає pinned SHA-256,
шрифт валідний; anonymous files401, legacy media404/no-store. У DB 227 assets,45 files,42 trusted thumbnail grants.
Усі **227 старих медіафайлів** збігаються з backup за SHA-256.

**Невирішено:** 14 старих медіа-прив’язок (8 current,6 history-only) без підтвердженої provenance;
байти збережені, але файловий доступ закритий. Це було пояснено перед повторним наказом деплою;
наказ не перетворено на підтвердження власності. Authenticated production edit/export і photo/GPU SLO не перевіряли.

Результат: деплой виконаний; відновлення доступу до цих legacy-медіа залишається окремою роботою.
