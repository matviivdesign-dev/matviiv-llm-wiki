# Krita: що це за редактор (дослідження)

Дата дослідження: 2026-11-08. Записано: 2026-11-09, Богдан попросив: «зафіксуй у wiki».
Контекст: сесія Claude Code. Запит дослівно: «досліди що це таке Krita опенсорс графічний редактор».
Спосіб: вебпошук і читання сторінок. Програму не запускали.

## Що це

- Безкоштовний редактор із відкритим кодом для цифрового малювання і 2D-анімації (растровий). (Wikipedia)
- Напрями за FAQ: ілюстрація, концепт-арт, matte painting, текстури, комікси, анімація. Фотообробка у FAQ не згадана.
- FAQ: «Krita isn't much fun without a pressure sensitive tablet.»
- Сумісність із Photoshop за FAQ: схеми гарячих клавіш, обмежений імпорт пензлів ABR, читання тексту з PSD.
- Історія (Wikipedia): 1998 — прототип Qt-інтерфейсу для GIMP (Matthias Ettrich); 2004 — перший випуск у KOffice 1.4;
  2009 — поворот до цифрового малювання; 2013 — Krita Foundation.
- Розробка: Krita Foundation і KDE. Торгова марка належить Stichting Krita Foundation.
- Ліцензія: GPL-3.0-only (Wikipedia). FAQ: якщо змінюєш Krita і поширюєш результат, мусиш поділитися змінами;
  «What you create with Krita is your sole property», комерційне використання дозволене.
- Всередині (Wikipedia): C++ і Qt, полотно на OpenGL, керування кольором, рушій пензлів, неруйнівні шари й маски,
  векторні інструменти, плагіни на Python, формат `.kra`.
- Анімація (Wikipedia): покадрова, onion skin, експорт через FFmpeg у GIF, AVI, MP4.

## Версії й платформи

- Сторінка завантаження, перевірено 2026-11-08: стабільна 5.3.4.1 від 2026-10-07; нічні збірки Krita Plus і Krita Next.
- 2026-03-24 вийшли 5.3.0 і 6.0.0 з одного архіву коду: 5.3 на Qt5, 6.0 на Qt6. В анонсі 5.3 — стабільна лінія,
  6.0 — «unstable beta». Роадмап 2026: 5.3 стандартна, 6.0 експериментальна.
- LinuxToday, 2026-06-30: вийшла 6.0.2, для продакшну рекомендована 5.3.2.
- Системи: Windows, macOS, Linux, Android. iPad та iPhone не підтримуються.
- Безкоштовно: прямі завантаження для Windows, macOS, Linux. Платно: Microsoft Store, Steam, Epic Games Store, Mac App Store;
  покупка підтримує розробку.

## Роадмап 2026

Інтерфейс для мобільних на QML, робота з файлами на Android, ідея формату на SQLite з безперервним збереженням, інтерфейс для HDR,
керування кольором для векторних шарів, оновлення за регіонами для великих зображень, векторизовані фільтри, збірки для Windows ARM.

## Гроші

- Фонд розробки за зразком Blender, працює приблизно з 2021. Intel — перший корпоративний спонсор із 2022, €30 000 на рік.
- Сторінка підтримки: фонд оплачує чотирьох розробників на повну ставку. Дата цієї сторінки неясна.

## Генеративний ШІ

Єдиного формального документа не знайдено, позиція зібрана з форуму й розсилки.

- Форум krita-artists: «the Krita team doesn't support AI in its current state». Окреме оголошення: плагіни й інструменти з вбудованим ШІ,
  залежністю від ШІ або кодом, написаним ШІ, на форумі більше не терплять.
- Розсилка, квітень 2026: мораторій на використання й обговорення ШІ для написання коду Krita до жовтня.
- Форум, тред про LLM-код: мейнтейнерська позиція — не приймати код, згенерований LLM.
- Розсилка, 2024: «not planning on adding generative AI for now».
- Сторонній плагін Krita AI Diffusion (Acly), GPL-3 за даними реєстру: генеративна заливка виділення, live painting, апскейл.
  Генерує через ComfyUI: локальний, віддалений власний або сервісний; є платний хостинг Interstice.cloud.
  Моделі: SD 1.5, XL, Flux, частково SD3.

## Локальна перевірка (2026-11-08)

- У `~/matviiv-llm-wiki` і `~/ddd-llm-wiki` слово Krita не знайдено.
- `/Applications/krita.app` немає.

## Висновки Claude (не з джерел)

- Через GPL код Krita не можна перенести в закритий продукт на кшталт module.build, не відкривши цей продукт. Можна брати лише ідеї.
  Юристом не перевірено.
- Плагін AI Diffusion теоретично може працювати з ComfyUI Богдана. Не пробували.

## Розбіжності й не перевірене

- Wikipedia: остання 5.3.4 від 2026-09-15 і прев'ю 6.1. Сторінка завантаження новіша: 5.3.4.1. Взято її.
- Версія плагіна AI Diffusion у джерелах різна (1.43.0, 1.53.0), поточну не з'ясовано.
- Не перевірено: чи продовжено мораторій після жовтня 2026; актуальність даних про чотирьох розробників; поточну суму фонду;
  чи рекомендована вже лінія 6.x.

## Джерела

- https://krita.org/en/download/
- https://docs.krita.org/en/KritaFAQ.html
- https://en.wikipedia.org/wiki/Krita
- https://mail.kde.org/pipermail/kimageshop/2026-March/017385.html
- https://krita.org/en/posts/2026/krita-5.3.0-released/
- https://krita.org/en/posts/2026/roadmap-2026/
- https://www.linuxtoday.com/blog/krita-6-0-2-released-as-qt-6-build-5-3-2-remains-production-choice/
- https://krita.org/support-us/
- https://krita.org/en/posts/2021/join-the-new-development-fund/
- https://cdn.80.lv/articles/intel-becomes-the-first-corporate-sponsor-of-the-krita-development-fund/
- https://krita-artists.org/t/change-in-policy-for-topics-related-to-generative-ai-tools-on-krita-artists/75230
- https://krita-artists.org/t/plugins-and-tools-with-integrated-ai-ai-dependencies-or-vibed-ai-generated-code-are-no-longer-tolerated-on-the-forum/179552?page=3
- https://mail.kde.org/pipermail/kimageshop/2026-April/017403.html
- https://krita-artists.org/t/policy-on-llm-code/178248/12
- https://mail.kde.org/pipermail/kimageshop/2024-February/016983.html
- https://github.com/Acly/krita-ai-diffusion
