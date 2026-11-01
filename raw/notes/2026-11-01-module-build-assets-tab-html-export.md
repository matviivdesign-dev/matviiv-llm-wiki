# 2026-11-01 — module.build: одна вкладка Assets і експорт у HTML

Богдан (дослівно):
- «компоненти та асети не краще зібрати в одну вкладку під назвою бібліотека? [Image #136] [Image #137] як думаєш
  Можемо робити експорт у html?» (скриншоти: ліва панель з окремими вкладками Assets і Components)
- Я відповів: так, як у Penpot — розділи Components, Colors, Typography в одній вкладці; назву радив лишити «Assets»,
  бо «бібліотека» в застосунку вже означає Shared library, Ref Library та Icon Library. Експорт у HTML — так, генератор
  коду вже є (Inspect → Code); обмеження — код «як намальовано», не готовий сайт.
- Богдан: «Роби» (назву не обрав — лишив Assets, як радив).

Зроблено (2026-11-01, коміти `c35ef93` і `4779249`):
- Вкладки Components більше нема: у лівій панелі 5 вкладок замість 6. Assets: угорі пошук (з фільтром All assets /
  Components / Colors / Typographies), сортування і книжка спільних бібліотек; далі розділи Components (згортається,
  перемикач список/картки і «+»), Colors, Typographies, стилі підключених бібліотек. Одна підказка, коли файл порожній.
- «Show in assets panel» з меню шару відкриває Assets на картці компонента (пошук очищається, фільтр показує компоненти).
  Хто мав збережену вкладку Components — потрапляє на Assets.
- Експорт у HTML: тип HTML у секції Export правої панелі (поруч із PNG/JPG/WebP/SVG/PDF, без масштабу) і пункт
  «Export HTML» в AI-меню фрейму. Файл — та сама сторінка, що копіює «Copy all code» в Inspect: HTML + CSS, шрифти з
  Google Fonts, картинки вшиті. У `.penpot` HTML-налаштування не йде (Penpot такого експорту не має).

Попутно: два e2e були застарілі ще до цієї роботи — library-more чекав напис «at your team» (змінено на «in your
workspace» у `eaac37a`), inspect-more — праву панель 280 px (звужена до 266 у `9cf0347`). Оновлено.

Обмеження HTML: фрейми з auto-layout стають flex, решта — абсолютні координати. Для показу й передачі, не як готовий
сайт (для цього — «Build this with code»).

Тести (2026-11-01): 14 e2e (frame-ai, export, inspect, inspect-more, assets, assets-groups, components, library,
library-more, layers-more, menu-more, paste-svg, tools, theme-a11y), юніт-тести застосунку й моделі (698), tsc, eslint чисті. Не запушено, не задеплоєно.
