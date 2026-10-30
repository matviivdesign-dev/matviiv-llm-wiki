# 2026-10-30 — paper-dream перейменовано на dream, залито на Vercel і GitHub

Контекст: після запитання «ми робили про сон проект ще?» і відповіді з хаба [[paper-dream]] Богдан попросив:

- «а можеш переназвати і залити на vercel - тілкьи мій vrcel»
- на уточнення назви й простору: «dream», простір `matviivdesign` (не агенційний `ddd-agency`, який у CLI обраний
  за замовчуванням)
- «так залий це також на мій власний github»

## Що зроблено

- `~/projects/paper-dream`, гілка `main`: `package.json` → `"name": "dream"`, `.vercel` у `.gitignore`; коміт
  `3970422`. Папка на диску лишилась `~/projects/paper-dream`, заголовок сторінки лишився «Паперовий сон».
- Vercel: проєкт `dream` у команді `matviivdesign` (`vercel project add`, `vercel link`, `vercel deploy --prod`).
  `dream.vercel.app` зайнято, тому production-домен — https://dream-smoky-five.vercel.app (перевірено: 200,
  заголовок «Паперовий сон», JS-чанк 776 КБ / 216 КБ gzip). Другий alias `dream-matviivdesign.vercel.app` віддає
  302. Збірка — `tsc --noEmit && vite build`, фреймворк Vite автовизначено, Node 24.
- GitHub: приватний репозиторій https://github.com/matviivdesign-dev/dream під акаунтом Богдана
  `matviivdesign-dev` (не в організації `ddd-agency`), `main` запушено, `origin` прив'язано.
- Не зроблено: Git-інтеграцію Vercel ↔ GitHub не вмикав (деплой був з CLI); видимість репозиторію — приватна за
  замовчуванням, публічною не робив; Vercel-протекцію прев'ю не чіпав.
