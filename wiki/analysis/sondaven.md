---
type: analysis
title: "Son Daven — технічний аналіз"
created: 2026-09-30
updated: 2026-10-15
sources:
  - raw/notes/2026-10-15-lenval-reverse-engineering.md
tags: []
---
# Son Daven — технічний аналіз

**URL:** https://sondaven.com/
**Дата аналізу:** 2026-08-05
**Тип:** Ultra-premium resort hotel website (Яремче, Карпати, Україна)

---

## Платформа

**Webflow** — сайт зібраний на Webflow з глибокою кастомізацією:
- `data-wf-domain`, `data-wf-page`, `data-wf-site` атрибути
- CSS і JS з `cdn.prod.website-files.com`
- Webflow CMS (`w-dyn-list`, `w-dyn-item`) для динамічного контенту
- **185 `w-embed` блоків** — це вдвічі більше ніж у era-residence.com (93), що свідчить про ще глибшу кастомізацію
- Хостинг через Webflow + Cloudflare CDN

---

## Стек технологій

### Анімації та інтерактивність
- **GSAP 3.13-3.14** — основний рушій анімацій
  - `gsap.min.js` — ядро
  - `ScrollTrigger.min.js` — scroll-based анімації
  - `SplitText.min.js` — розбиття тексту для анімацій
  - `CustomEase.min.js` — кастомні easing-криві
  - **`Flip.min.js`** — FLIP-анімації (First, Last, Invert, Play) для плавних переходів між станами
- **Lenis 1.3.15** — smooth scroll
- **Swiper 11** — слайдери (новини, локації на мобільному)
- **Barba.js** — page transitions

### 3D та WebGL (головна фішка сайту)
- **Slater.app** — платформа для створення 3D-сцен у Webflow (аналог Spline, але спеціалізований для нерухомості/архітектури)
  - *2026-10-15: мабуть, неточно.* На lenvalproperties.com через Slater вантажиться звичайний авторський JS (67 КБ,
    функції `init…`), тож Slater — хостинг власного коду, а 3D тут — код автора. Висновок з одного сайту:
    [[2026-10-15-lenval-reverse-engineering]].
  - `assets.slater.app/slater/18883.js` — основний скрипт
  - `assets.slater.app/slater/18883/55210.js` — bundle з 3D-сценами
- **Custom WebGL canvas** — власний WebGL-рендерер для композитингу відео/зображень з grid-based pixelation ефектом
  - Вершинний і фрагментний шейдери для обробки текстур
  - Параметри: `blackPoint`, `whitePoint`, `threshold`, `xSquares`, `ySquares` для контролю пікселізації
  - Підтримка відео (MP4/HEVC) і зображень (AVIF/WebP) як текстур
  - IntersectionObserver для паузи/відтворення при видимості
  - ResizeObserver для адаптивного рендерингу

### 3D-сцени (10+ сцен)
1. `data-intro-over-scene` — Hero секція (6 шарів: гори, сіно, дерево, вівці, хмари, птахи)
2. `data-intro-bg-scene` — Hero фон (3 шари: гори, хмари, птахи)
3. `data-prolog-scene` — Prolog відео (2 відео: ліве + праве)
4. `data-about-scene` — About секція (2 шари: птахи, лелека)
5. `data-seasons-scene` — Seasons таби (2 шари: літо/зима з crossfade)
6. `data-benefits-intro-scene` — Benefits intro (3 шари: отвір, люди, птахи)
7. `data-benefits-outro-scene` — Benefits outro (3 шари: вівці, птахи, дерево)
8. `data-fin-scene` — Fin секція (1 шар: гори)
9. `data-dev-over-scene` — Developer over (1 шар: хмари)
10. `data-dev-bg-scene` — Developer bg (4 шари: хмари + 3 набори птахів)
11. `data-factoid-scene` — Factoids (3 шари: річка, вівці, людина)
12. `data-faq-scene` — FAQ (2 шари: птахи)
13. `data-footer-scene` — Footer (2 шари: гори, вівці)

### Hero відео
- **120 WebP-фреймів** для hero-секції (день + ніч)
- `assets.sondaven.com/hero-video/000.webp` ... `119.webp`
- `assets.sondaven.com/hero-video-dark/000.webp` ... `119.webp`
- Автоматичне перемикання день/ніч за часом доби (7:00-24:00 = день)

### Відео-асети
- Власний домен `assets.sondaven.com` для відео
- 23 відео-файли у сценах (MP4 + HEVC)
- Формати: `.mp4` (стандартний) + `.hevc.mp4` (HEVC-кодек для кращої компресії)
- Cloudflare CDN з кешуванням (7 днів)

### Шрифти
- **KTF Metro Blueline** — display (заголовки)
- **KTF Metro Roman** — body (текст)
- CSS-змінні: `--_fonts---font-display`, `--_fonts---font-body`
- Шрифти завантажуються через Webflow (не Typekit)

### Куки
- **Finsweet Cookie Consent** (`@finsweet/cookie-consent@1`) — GDPR-сумісне управління кукі

### Аналітика
- **Google Tag Manager** (ID не видно в HTML, але скрипт присутній)

---

## Архітектура

### Кастомний код
- **185 `w-embed` блоків** — дуже глибока кастомізація
- Кастомні `data-*` атрибути (40+ унікальних):
  - `data-*-scene` — 3D-сцени (Slater.app)
  - `data-scroll-reveal` — scroll-анімації появи
  - `data-slider-reveal` — слайдер з reveal-ефектом
  - `data-magnetic-inner-target` — магнітні кнопки
  - `data-magnetic-strength` — сила магнітного ефекту
  - `data-marquee` — marquee-ефект
  - `data-sound-toggle` — перемикання звуку
  - `data-tabs` — таби (6 типів апартаментів + новини + будівництво + сезони)
  - `data-modal-vim-video` — модалки з відео для кожного типу апартаментів
  - `data-load-more` — підвантаження контенту
  - `data-view-all` — перегляд всіх елементів
  - `data-prevent-flicker` — запобігання мерехтінню
  - `data-noise` — noise-текстура
  - `data-snap` — snap-скрол

### Дизайн-система
- CSS-змінні для кольорів: `--_colors---base-0--100`, `--_colors---base-1000--100`
- CSS-змінні для тривалості: `durS` (0.4s), `durM` (0.8s), `durL` (1.2s)
- Custom easing: `InOut`, `Out`, `In`, `Ease`, `Write`
- Breakpoint: 992px

### CMS-колекції (Webflow CMS)
- `apartments-cms` — апартаменти (6 типів: studio, superior, suite, deluxe, family, penthouse)
- `apartments-gallery-cms` — галерея апартаментів
- `apartments-tabs-cms` — таби апартаментів
- `benefits-cms` — переваги
- `faq-cms` — FAQ
- `gallery-cms` — галерея
- `locations-cms` — локації
- `mob_location-cms` — мобільні локації (Swiper)
- `news-slider-cms` — новини (Swiper)
- `stages-cms` — хід будівництва
- `tags-cms` — теги
- `contact-cms` — контакти
- `social-cms` — соцмережі
- `modal` — модалки

### Мультимовність
- `data-wf-locale-id` — Webflow локалі
- `hrefLang` атрибути: `x-default`, `uk`, `en`
- Редирект `/` → `/ua` за замовчуванням
- Сторінки: `/ua`, `/en`

---

## Сторінки

- `/ua` — Home (українська)
- `/ua/news` — Новини
- `/ua/construction-progress` — Хід будівництва
- Апартаменти (модалки): studio, superior, suite, deluxe, family, penthouse

### Новини
- "Туристичний та інвестиційний потенціал Яремче" (21/4/2026)
- "Forbes про Son Daven" (25/3/2026)

### Хід будівництва
- "Хід будівництва Son Daven: підсумки липня" (31/7/2026)
- "Son Daven: звіт будівництва за червень"
- "Динаміка будівництва Son Daven у квітні"
- "Будівництво Son Daven у травні"
- "Будівництва Son Daven: нова легенда інвестиційної нерухомості в Карпатах"

---

## Інфраструктура

- **CDN:** Cloudflare (з кешуванням)
- **Хостинг:** Webflow (AWS Lambda під капотом — `x-wf-region: us-east-1`)
- **Відео-хостинг:** Власний домен `assets.sondaven.com` (Cloudflare)
- **3D-сцени:** Slater.app (`assets.slater.app`)
- **HTTPS:** HSTS enabled (`strict-transport-security: max-age=31536000`)
- **CSP:** `frame-ancestors 'self'` (заборона вбудовування в iframe)
- **X-Frame-Options:** `SAMEORIGIN`

---

## Ключові технічні рішення

1. **Slater.app + Custom WebGL** — найцікавіша частина. Вони не просто використовують готові 3D-сцени, а написали власний WebGL-рендерер для композитингу відео з pixelation-ефектом. Це дозволяє створювати "живі" зображення, де відео-шари (птахи, хмари, вівці) рухаються поверх статичних зображень (гори).

2. **120-фреймова hero-анімація** — замість відео використовують послідовність WebP-зображень (120 кадрів). Це дає кращий контроль над якістю і розміром, але вимагає більше HTTP-запитів.

3. **День/ніч автоматика** — сайт автоматично перемикає hero-відео між денною і нічною версією за часом доби користувача (7:00-24:00 = день).

4. **HEVC-кодек** — використовують `.hevc.mp4` для деяких відео (краща компресія, але менша підтримка браузерів).

5. **Grid-based pixelation** — власний шейдер для створення ефекту "пікселізації" відео з налаштовуваною сіткою (`xSquares`, `ySquares`). Це створює художній ефект "цифрового мистецтва".

6. **185 w-embed блоків** — рекорд для Webflow-сайтів. Для порівняння, era-residence.com має 93. Це свідчить про дуже глибоку кастомізацію.

7. **6 типів апартаментів** — кожен тип має власну модалку з відео-презентацією (studio, superior, suite, deluxe, family, penthouse).

8. **Хід будівництва** — окремий розділ з регулярними оновленнями (щомісяця). Це важливо для інвестиційного проєкту.

---

## Порівняння з era-residence.com

| Аспект | era-residence.com | sondaven.com |
|---|---|---|
| Платформа | Webflow | Webflow |
| w-embed блоків | 93 | 185 |
| 3D/WebGL | Немає | Slater.app + Custom WebGL |
| Відео-сцени | 7 (прості) | 23 + 120-фреймова hero |
| Анімації | GSAP + Lenis + Barba | GSAP + Lenis + Barba + Flip |
| Слайдер | Кастомний | Swiper 11 |
| Шрифти | Typekit (Ambroise, Sloop) | KTF Metro (Blueline, Roman) |
| Мультимовність | Немає | UA + EN |
| CMS-колекцій | 10 | 14 |
| Хід будівництва | Немає | Є (щомісячні оновлення) |
| День/ніч | Немає | Автоматичне перемикання |

---

## Висновок

Це **ultra-premium real estate сайт** рівня Awwwards Site of the Day. Webflow використаний як основа, але 90% інтерактивності — кастомний код:
- Власний WebGL-рендерер для 3D-сцен
- 120-фреймова hero-анімація
- 23 відео-шари з pixelation-ефектом
- Автоматичне перемикання день/ніч

**Бюджет розробки:** орієнтовно $30,000-60,000 (судячи з рівня кастомізації, 3D-сцен і кількості відео-асетів). Це один з найскладніших Webflow-сайтів, які я бачив.

**Хто робив:** Судячи з `sondaven-dev` в CSS-файлі, сайт розроблявся як "dev" проєкт. Назва "Son Daven" (Сон Давен) — це гра слів: "сон" (sleep/dream) + "Давен" (можливо, прізвище або місце).
