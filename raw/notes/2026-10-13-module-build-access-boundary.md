# module.build-next — session/file access boundary, contract before code

2026-10-13. Богдан: «працюй далі», після safe batches і оцінки архітектурного roadmap.
Наступний запропонований зріз — реальні session/HTTP/WS permissions. Початок code `9efd444`, wiki `3c93fb4`.
Зберігаємо wiki-first. Старий module.build і паралельні Sitemap/uk/styles зміни не чіпаємо.

Read-only огляд: HTTP api.ts використовує auth.api.getSession з cookie cache (5 хвилин);
documents.ts так само приймає cookie або raw session token на WS admission і перевіряє canOpen.
Chat GET/PATCH/DELETE перевіряють власника, але не поточне членство в команді файла.
CORS не є перевіркою дозволу на mutation; HTTP API/WS admission не мають власного Origin guard.
Це code-level ризики до негативних тестів, не live exploit і не аудит усіх endpoint-ів.

Feature MB-ACCESS-001, обмежений перший зріз:
- Захищений HTTP request і кожен новий WS document admission перевіряють чинну DB session,
  не лише cookie cache. Forged/expired/deleted session відхиляється; userId з body/query не є identity.
- CanOpen залишається командним правилом: чинний team member має read/write; нову рольову модель не вводимо.
  Чужий/відсутній/невалідний file ID не відкриває document і не дозволяє mutation.
- Versions належать саме запитаному file. Chats належать user І доступному йому file; після видалення
  membership попередній chat ID не дає читати/міняти/видаляти розмову.
- Unsafe HTTP requests з наявним чужим/null Origin відхиляються; WS з наявним чужим Origin теж.
  Origin відсутній у non-browser clients — не замінник credentials, valid cookie/raw WS token усе одно потрібний.
  У production дозволений configured app origin; localhost aliases лишаються лише для development.
- Захищені API responses no-store. Публічні assets/fonts за існуючою моделлю не перепроєктовуємо.
- Позитивні control cases: власний файл, колега в команді, cookie/raw-token WS, власні chats,
  version restore зі справжньою HTTP authorization і живим WS peer, durable save.

Форма: невеликий спільний request/session boundary, без заміни better-auth/Hono/Hocuspocus;
production HTTP composition можна імпортувати без запуску main/listeners. Тести запускають справжні
auth handler + Hono + Hocuspocus + Postgres, не підмінені canOpen/getSession і не production services.
Одноразова labelled PostgreSQL, schema з наявних Drizzle tables, loopback HTTP/WS, лише синтетичні акаунти.
Жодних .env/live DB/LLM/ComfyUI, test data чи secrets у wiki. Harness перевіряє ownership БД до schema writes.

AC: signed-cookie/fresh-session HTTP; cross-team file and version denial without writes;
chat membership revocation; real WS admission with cookie/raw/invalid/expired/revoked identities;
Origin/UUID guards; allowed same-team HTTP→restore→WS path. Спочатку failing tests, потім fix;
default/type/arch/docs, isolated DB integration, clean exact commit і попередній browser regression.

Межі: admission/request boundary, не миттєве відкликання вже відкритого WS subscription, не atomic
permission check+mutation при конкурентній зміні membership, не новий RBAC, не повний security audit.
Вже отримані bytes не відкликаються. Public assets, SSRF/quotas, invite/admin policy, active WS revocation,
production secret hardening, release/WASM/migrations/backup/NFR потребують окремих зрізів.

Перевірені першоджерела щодо cache та admission hooks:
https://better-auth.com/docs/concepts/session-management
https://tiptap.dev/docs/hocuspocus/server/hooks
Реалізацію звіряємо також зі встановленими версіями бібліотек у checkout.
