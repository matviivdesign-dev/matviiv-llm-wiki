# Lost receipt probe correction

2026-10-14. Уточнення плану 6bbf130 після першого run із withheld receipt: обидва нові cases
впали при first fresh-process confirmation. Bytes, updated_at, modified_at і file xmin незмінні,
але document xmin змінився (1k: 1514 → 1517, 10k: 1529 → 1532). Попередні 39 tests пройшли.
Це окремо від очікуваного RED із доставленою відповіддю; перший failure зберігається в evidence.

Причина code-confirmed: production documents.ts після storeDocument викликає indexComments;
comments.ts:40 оновлює documents.commentsIndexedAt у власній transaction. Тобто службовий індекс
ділить фізичний рядок з документом; document xmin не ізолює повторний запис snapshot.
Початковий план уже відділяв no-op document confirmation від zero auxiliary writes, але обрав
непридатний physical-row witness. Немає підстав переписувати comment indexing заради цього тесту.

Перед зміною тесту фіксуємо уточнення: test-only owned-PG triggers рахують UPDATE OF state,updated_at
окремо від UPDATE OF comments_indexed_at; перший counter має не змінюватися на no-op confirmation,
навіть UPDATE SET state=state має його збільшувати. Окремий позитивний контроль до live load підтвердить
обидва лічильники. Bytes, updated_at, modified_at, file xmin та recovery pairs лишаються строгими checks.
Document xmin і comments_indexed_at — діагностичні поля, не promise zero writes.
Після retry index-write counter має зрости, пояснюючи physical-row change. Реальний replay/save/new-edits
контракт та expected receipt не послаблюємо. Runtime, auth, store, comment indexing не змінюємо.
Повторне індексування — окремий можливий optimization slice, не data-loss finding чи reconnect speedup.
