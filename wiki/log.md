# Log

Append-only. Формат: `## [YYYY-MM-DD] ingest|query|lint | Назва`

## [2026-07-26] setup | Скафолд wiki

Створено структуру `raw/` + `wiki/`, схему в `CLAUDE.md`. Джерел ще немає.

## [2026-07-27] ingest | costter — опис проєкту, фічі, етап

Створено wiki/projects/costter/ (хаб + фічі) і raw/projects/costter/. Джерело —
аналіз кодобази ~/projects/costkeeper і робоча сесія 2026-07-27. Проект
перейменовано costkeeper → costter (зі слів Богдана; артефакти ще під старою
назвою). Оновлено index.md (Projects) і me.md (Активні проекти).

## [2026-09-12] ingest | Проєкт matviiv.design + конвеєр SEO-контенту + стаття №1

Брейншторм із Богданом про агентів для SEO-статей. Рішення: просуваємо matviiv.design (не ddd), статті англійською, головний режим — веб-дослідження, зверху обов'язково 5 питань Богдану і/або факти з коду; клієнтів не називаємо, цифри лише з первинних джерел. Зроблено скіл `~/.claude/skills/seo-content` і агент `seo-researcher-web`; пробний прогін по темі «AI і адаптивність» дав придатне досьє (ключ `AI responsive design 2026`, три прогалини під підхід Богдана, сім чужих цифр без джерела). Джерела перенесено з репо сайту у `raw/projects/matviiv-design/seo/ai-responsive-design/` (brief, web-research). Створено [[matviiv-design]], [[seo-content-pipeline]], [[ai-responsive-design]]; оновлено index, me. Решта агентів (code, drive, stories, writer, editor) — TBD, після відповідей на інтерв'ю.

## [2026-09-12] ingest | Чернетка v1 статті «AI і адаптивність» (en)

На прохання Богдана накидав чернетку без інтерв'ю: з веб-досьє і коду сайту (ADAPTIVE.md, скіл adaptive-design, grid.config.ts, adaptive-tailwind.js). ~1900 слів, структура за досьє. Голос Богдана позначено 7 плейсхолдерами [INTERVIEW], один [CODE] під before/after компонента, один [VERIFY] (дата Baseline container queries). Файл `wiki/projects/matviiv-design/articles/ai-responsive-design/draft.md`; сторінку статті оновлено.
