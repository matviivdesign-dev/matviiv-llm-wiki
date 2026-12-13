# module.build — як працює Muzli (довідка, 2026-12-14)

Контекст: сесія Claude Code, Богдан питав «як працює muzli», «а з яких джерел тягне воно?», «воно автоматично тягне
контент з … дизайн-галерей», потім: «зафіксуй у wiki модуля». Навіщо це module.build — він не сказав.

Джерела: https://muz.li/about/, https://muz.li/llms-full.txt (прочитано 2026-12-13).

- **Що це.** Розширення для браузера: нова вкладка показує стрічку свіжого дизайну й техно-новин. Дві вкладки — Design
  і Tech; «Not Interested» прибирає непотрібне. Без розширення — сайт muz.li як домашня сторінка; там же тематичні
  добірки (UI-кіти, ілюстрація, фото).
- **Як відбирає.** Muzli: «continuously scans 200+ leading design sources» і поєднує «automated curation with human
  discovery»; редакція вручну відбирає велику частину стрічки (Muzli Picks, блог Muzli).
- **Інші канали.** Роботи напряму від дизайнерів; «partner sites» — без назв.
- **Названі джерела** (повного списку Muzli не публікує). Дослівно в тексті: Dribbble, Behance, Designspiration,
  Mashable, TechCrunch. Дослівно серед логотипів: Product Hunt, Designer News, TED, Bored Panda, Sidebar, «Vlogs».
  З автоматичного переказу сторінки (не звірено): Awwwards, Siteinspire, CSS Winner, HTTPSTER, ArtStation, Little Big
  Details, Smashing Magazine, Codrops, Abduzeedo, Design Milk, Designboom, Dezeen, Colossal, Webdesigner Depot, Fast Co.
  Design, A List Apart, Swiss Miss, Tuts+, The Verge, Wired, The Next Web, Ars Technica, Engadget, Gizmodo, Re/code,
  Hacker News, CNN, Vox, Forbes, Buzzfeed, The Onion.
- **Чого Muzli не розкриває.** Яким способом тягне (RSS, API чи парсинг сторінок; припущення Claude — суміш, бо в
  Dribbble і Behance є API, а в блогів RSS), за яким правилом робот відбирає, чи є угоди з джерелами.
- **Як показує.** Картинка, заголовок, назва джерела; клік веде на оригінал — вітрина з посиланнями, не копія робіт.
- Цін, платних функцій і змін 2026 року пошук не дав.
