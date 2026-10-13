# module.build: місткість за користувачами

Дата: 2026-10-14. Після дослідження photo-canvas performance Богдан запитав:

> архітектурно на який обєм користувачів розрахований module build

Scope дослідження: новий `/Users/bogdanmatviiv/module.build-next`, HEAD `1e6c25e`, read-only.
Старий Penpot checkout не перевірявся як production capacity. Ніяких нових навантажувальних тестів,
змін продуктового коду, конфігурації, live DB, push чи deploy не робилось.

## Історичний намір і наявні виміри

- `raw/projects/penpot-ai/2026-10-03-build-session.md`: історична розмова про власний сервер для команди
  приблизно 10 дизайнерів. Початкові ціни/характеристики були неперевіреними оцінками для Penpot;
  їх не переносимо як benchmark або гарантовану місткість нового застосунку.
- `wiki/projects/module-build/module-build-rewrite-plan.md`, етап 6: переїзд команди на сервер із Caddy,
  застосунком, Postgres і object storage ще позначений як план.
- `raw/projects/penpot-ai/2026-10-13-workload-measurements-implementation.md`, `d17d12a`: synthetic
  1k/2, 10k/2, 10k/8 shapes/clients, по три виміряні повтори. Це не 10k користувачів.
- `raw/projects/penpot-ai/2026-10-14-reconnect-profiling-implementation.md`, `2af579f`: ті самі розміри,
  9 diagnostic + 9 звичайних measured samples. Ordinary 10k/8 reconnect median 413.7 ms; не WAN/SLO.
  Node-клієнти й сервер працювали на одному event loop, Apple M2 Max/96 GiB RAM; auth і persistence
  підмінені memory fixtures, затримка сховища 10 ms. Реального PostgreSQL/HTTP auth, браузерів,
  багатьох команд і тривалого навантаження ці цифри не включають. RSS охоплює також клієнтів/стенд.
- `architecture/features/workload-measurements.ts`: мета вимірів — вибрати limits після evidence;
  production SLO не затверджені. Наступні retry/lifecycle diagnostics не встановлюють загальну місткість.

## Поточний код: перевірено на `1e6c25e`

1. `packages/server/src/main.ts`: Hono HTTP і Hocuspocus WS запускаються в одному Node-процесі.
   `documents.ts` створює один document server. Відкриті Y.Doc знаходяться в пам'яті Hocuspocus.
   Рендерер працює у браузері користувача; сервер синхронізує та зберігає модель, не малює кожен кадр.
2. `document-turns.ts` і `persistence.ts`: per-file черги — process-local Map. Сама документація коду
   заперечує multi-server ownership. Persistence кодує повний Yjs snapshot; `document-store.ts`
   транзакційно замінює `documents.state` за fileId. Restore/direct connections також працюють через local live docs.
   Висновок: довільно додати другу репліку за load balancer і дозволити їм писати той самий файл небезпечно;
   спільна PostgreSQL не забезпечує обмін live edits чи спільний порядок checkpoint/restore/save.
3. `collaboration.ts`: debounce збереження 1500 ms, maxDebounce 10000 ms. Є guard перед повідомленням,
   per-file turn і recovery preparation перед застосуванням initial sync changes.
   `recovery-checkpoints.ts` кодує before, створює scratch Y.Doc, застосовує зміни та кодує merged state.
   Це потенційна CPU/RAM ціна reconnect burst; її prep підтверджено окремим synthetic профілюванням.
4. `db/index.ts`: PostgreSQL pool `max: 10`. Це десять DB connections на процес, не десять людей.
5. `active-access.ts`: перевірка для кожної document subscription приблизно через 2 s після завершення
   попередньої, також перед incoming messages; паралельні checks об'єднуються, успіх не кешується.
   `documents.ts.authorize` робить session query, потім `teams.ts.canOpen`: file/project query і membership query.
   Ілюстрація, не вимір: 1000 idle subscriptions за швидкої БД дають близько 500 checks/s і 1500 SELECT/s;
   edits додають роботу. Кількість subscriptions може перевищувати кількість людей.
6. `assets.ts`: метадані в PostgreSQL, байти на локальному диску, HTTP stream; object storage у коментарі
   позначено майбутнім. Потрібне спільне сховище або гарантована маршрутизація доступу перед multi-instance.
7. `anthropic.ts`: server-key proxy, запис usage у локальні JSONL. Персональні бюджети/ліміти позначені
   наступним кроком; це окрема місткість і вартість агентних запитів. Не називаємо відсутніми всі auth limits.
   `packages/bridge/src/main.ts` має локальний ліміт 4 ходи на панель; це не глобальна SaaS-черга.
8. `docker-compose.yaml` нового checkout піднімає лише dev PostgreSQL. Переглянута композиція не містить
   distributed document coordination, HA чи production load-test результату.

## Upstream можливість, не готова інтеграція

Офіційне джерело, перевірено 2026-10-14:
https://tiptap.dev/docs/hocuspocus/server/extensions/redis

Hocuspocus має Redis extension для обміну змінами/awareness між інстансами; Redis не є durable storage.
Документація також застерігає, що передавання повідомлень усім інстансам саме собою не зменшує CPU.
У module ця extension не підключена в перевіреній composition; наші direct save/restore/checkpoint paths
потребують окремої multi-instance перевірки. Реклама upstream про масштаб не є тестом нашого продукту.

## Інтерпретація / рекомендація

Поточна форма — один stateful application server для команди; історичний продуктовий орієнтир ~10 людей.
Не встановлено числової production межі, немає підстав обіцяти 50/100/1000 одночасних редакторів.
Вісім synthetic clients — межа наявного доказу, не hard cap. У моделі accounts/teams немає виявленого
ліміту саме 10 користувачів. Кількість зареєстрованих акаунтів не дорівнює активним сесіям чи активним документам.

Місткість залежить від одночасно відкритих файлів і їх Yjs-обсягу, редакторів на файл, темпу edits/reconnect,
asset traffic, SQL latency та AI concurrency. Для росту до сотень/тисяч активних потрібні вимірювання;
не слід наперед стверджувати, що 100 вимагають кількох серверів чи що один витримає 1000.

Пропонований наступний capacity-дослід: 10/25/50/100 активних сесій, різна кількість документів/редакторів,
окремі генератори клієнтів і сервер на визначеному production-подібному обладнанні, реальні DB/auth,
представницькі документи. Тривале редагування, idle, save, одночасний reconnect, AI bursts і відмова/рестарт;
стежити за latency/tails, event-loop lag, server-only RSS/heap, DB pool wait, stored-state correctness.
Це запропоновані тестові ступені, не погоджені ліміти чи доручення реалізувати стенд.

Шлях росту без повного переписування: окремі HTTP/WS/AI workers за потребою; document ownership/sharding
за fileId з failover/fencing або перевірена distributed coordination; спільні assets; quotas/backpressure;
оптимізація auth перевірок зі збереженням revocation semantics. Розподіл файлів не прискорює автоматично
один надто гарячий документ. Для launch capacity також потрібна обрана політика надійності/відновлення.
