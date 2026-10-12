---
type: analysis
title: "ERA Residence — технічний аналіз"
created: 2026-09-30
updated: 2026-09-30
sources: []
tags: []
---
# ERA Residence — технічний аналіз

**URL:** https://www.era-residence.com/
**Дата аналізу:** 2026-08-05
**Тип:** Premium real estate website (boutique residences, Estepona, Spain)

---

## Платформа

**Webflow** — сайт повністю зібраний на Webflow. Ознаки:
- `data-wf-domain`, `data-wf-page`, `data-wf-site` атрибути
- CSS і JS з `cdn.prod.website-files.com`
- Webflow CMS (`w-dyn-list`, `w-dyn-item`) для динамічного контенту
- Webflow Forms (`w-form`) для форми контакту
- Хостинг через Webflow + Cloudflare CDN

---

## Стек технологій

### Анімації та інтерактивність
- **GSAP 3.15** — основний рушій анімацій
  - `gsap.min.js` — ядро
  - `ScrollTrigger.min.js` — scroll-based анімації
  - `SplitText.min.js` — розбиття тексту для анімацій
  - `CustomEase.min.js` — кастомні easing-криві
- **Lenis 1.3.21** — smooth scroll (плавна прокрутка)
- **Lottie-web 5.12.2** — рендеринг Lottie-анімацій (JSON-анімації з After Effects)
- **Barba.js** — page transitions (переходи між сторінками без повного перезавантаження)

### Шрифти
- **Adobe Typekit** — `ambroise-francois-std` (display), `sloop-script-three` (accent)
- **Maison Neue Extended** — body text (через Typekit)
- CSS-змінні для типографіки: `--_fonts---font-display`, `--_fonts---font-body`, `--_fonts---font-accent`

### Відео
- Власний домен `assets.era-residence.com` для відео
- Формати: `.mov` + `.webm` (fallback)
- 7 відео з квітами бугенвілії + 1 OG-відео

### Храніння
- **Cloudflare R2** — для Lottie-файлів (`pub-157506367d4c4fa1825d7a6d26b687a2.r2.dev`)
- **Webflow Assets** — для зображень (з автоматичним ресайзом: 500w, 800w, 1080w, 1600w, 1920w)

### Аналітика
- **Google Tag Manager** — `GTM-WMDRV3P6`

---

## Архітектура

### Кастомний код
- **93 `w-embed` блоки** — це custom CSS/HTML/JS, вбудований в Webflow
- Кастомні `data-*` атрибути для JS-хуків (93 штуки):
  - `data-slider` — кастомний слайдер
  - `data-tabs` — таби
  - `data-modal` — модалки
  - `data-accordion-card` — акордеони
  - `data-marquee-css` — marquee-ефект
  - `data-magnetic-btn` — магнітні кнопки
  - `data-slow-scroll` — уповільнений скрол
  - `data-fit-text` — адаптивний розмір тексту
  - `data-scroll-horizontal` — горизонтальний скрол
  - `data-theme` — перемикання тем

### Дизайн-система
- CSS-змінні для кольорів: `--_colors---base-0--primary`, `--_colors---base-1000--primary`
- CSS-змінні для тривалості анімацій: `--dur-s` (0.4s), `--dur-m` (0.8s), `--dur-l` (1.2s)
- CSS-змінні для easing: `--ease-in-out`, `--ease-out`, `--ease-in`
- Grid-based layout з кастомними одиницями: `--_special-units---scale-ratio`

### CMS-колекції (Webflow CMS)
- `amen-cms` — зручності (amenities)
- `benefits-cms` — переваги
- `apart-type-cms` — типи апартаментів
- `gallery-cms` — галерея
- `contact-cms` — контакти
- `loc-cms` — локації
- `legal-cms` — юридичні документи
- `social-cms` — соцмережі
- `pins-cms` — pin-точки на карті
- `floating-tips` — плаваючі підказки

---

## Сторінки

- `/` — Home
- `/apartments` — Apartments (з фільтрацією: `?type=ground-floor`, `?type=ground-floor-basement`, `?type=penthouse-duplex`)
- `/contact` — Contact

---

## Інфраструктура

- **CDN:** Cloudflare (з кешуванням, `cf-cache-status: HIT`)
- **Хостинг:** Webflow (AWS Lambda під капотом — `x-lambda-id` в headers)
- **Регіон:** `us-east-1` (Webflow)
- **HTTPS:** HSTS enabled (`strict-transport-security: max-age=31536000`)
- **Кеш:** `surrogate-control: max-age=432000` (5 днів)

---

## Хто робив

З ASCII-арту в консолі:
- **Designer/Developer:** Ivan Chopei
- **Producer:** Maks Stepenko
- **Agency:** THEFIRSTTHELAST (thefirstthelast.agency)
- **Рік:** 2026

---

## Ключові технічні рішення

1. **Дуже кастомний Webflow** — 93 w-embed блоки свідчать про глибоку кастомізацію. Це не типовий "drag-and-drop" Webflow, а скоріше "Webflow як основа + багато кастомного коду".

2. **Barba.js для transitions** — рідкісне рішення для Webflow. Зазвичай Webflow-сайти роблять повний page reload. Тут — SPA-подібні переходи.

3. **Lenis + GSAP ScrollTrigger** — професійна комбінація для smooth scroll + scroll-based анімацій. Це рівень Awwwards-сайтів.

4. **Кастомний слайдер** — не використовують Swiper/Splide, а написали власний на GSAP (судячи з `data-slider` атрибутів).

5. **Магнітні кнопки** — `data-magnetic-btn` — це просунута інтерактивність, коли кнопка "притягується" до курсора.

6. **Відео в WebP/MOV** — використовують `.webm` для браузерів + `.mov` як fallback. Це незвично — зазвичай роблять навпаки (MP4 + WebM).

7. **Lottie для логотипу** — логотип агентства в футері — це Lottie-анімація з Cloudflare R2.

---

## Висновок

Це **premium real estate сайт** рівня Awwwards. Webflow використаний як CMS і основа, але 80% інтерактивності — кастомний код на GSAP + Lenis + Barba. Рішення типові для дорогих маркетингових сайтів: smooth scroll, scroll-triggered анімації, page transitions, magnetic buttons, custom slider.

**Бюджет розробки:** орієнтовно $15,000-30,000 (судячи з рівня кастомізації і агентства).
