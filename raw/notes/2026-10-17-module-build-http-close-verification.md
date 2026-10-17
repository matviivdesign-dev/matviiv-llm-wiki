# HTTP close completion — 2026-10-17

Продовження локального reliability plan після recovery/runtime gates, до коміту.
Перевірено Ponytail finding #38 проти installed Hocuspocus 4.7.0: Server.runDestroy викликає
httpServer.close(), але чекає document unload/onDestroy, не HTTP close event.

Додано deterministic regression: затримано лише native HTTP close, document transport реально закривається;
перед fix destroy помилково завершувався (1 FAIL / 3 PASS). Compatibility adapter тепер реєструє HTTP
close listener перед native destroy, чекає обидва завершення, зберігає receiver/concurrent idempotence
та native rejection. Три нові тести: delayed close, never-listened server, failure/listener cleanup.

Спроба прибрати чотири існуючі diagnostic sleep(20) НЕ підтвердила повного пояснення retention:
6 live-retry failures; проміжний full suite 7 FAIL / 757 PASS (додатково checkpoint-retry).
Один setImmediate також лишив 6 failures / 31 PASS у focused batch. Відновлено вихідні diagnostic sleeps,
без збільшення затримок, зміни census expectations чи retries. Після цього 764 tests / 98 files PASS
(39.62 s), typecheck/lint/arch/docs PASS. Це fix premature HTTP completion, не закриття всього #38.
Historic failures і цей негативний експеримент лишаються в docs/architecture/release-readiness.md.

qmd CLI inspection: updateCollections безумовно виконує custom update command інших collections,
навіть без --pull. Загальний update не запускали, щоб не робити сторонній git pull; search index
ще не оновлений. Markdown/wiki оновлення та Git-коміти не залежать від індексу.
