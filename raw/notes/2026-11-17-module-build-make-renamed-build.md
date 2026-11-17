# 2026-11-17 — module.build: Make перейменовано на Build

Контекст: розмова про двигуни й позови Figma ([[2026-11-17-figma-lawsuits]]). Figma має продукт Figma Make і вже
вимагала від Lovable прибрати назву «Dev Mode».

Богдан дослівно: «перейменуй make на build»; «я на лендосі це вже перейменував».

Зроблено (Claude, 2026-11-17): гілка `feat/rename-make-to-build` у `~/module.build-next-build` від `main` `eeb6dced`,
коміт `1c9825e7`, локально, не злито й не викочено.

- Видимі назви: New Build file (дашборд, меню файлу), Build page («+» у Pages), мітка Build у Code frame, назва виду файлу
  на дашборді, примітка на сторінці Memory, підказка на дошці «Built as an app: open its Build page», переклади uk.
- Меню «+» у Mac-застосунку: New Build File (`desktop/tabs.html`) — дійде до людей лише з наступним Mac-релізом.
- Слова агента: системна підказка, опис інструмента, помилки, текст `read_document`; помилка сервера «no such Build page».
- e2e-кроки, що клікають ці пункти.
- Не змінено: ідентифікатори `make` (вид сторінки, файли, інструмент агента `make`, гілки деплою `module-build/make-…`,
  тека `make-<slug>/`), щоб збережені файли й відкриті pull request працювали; коментарі в коді; старі release notes;
  лендинг (перейменував Богдан).
- Перевірено: `uk.test.ts` і `make.test.ts` — 13 тестів зелені. e2e на стенді не запускались.
