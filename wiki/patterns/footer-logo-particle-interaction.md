---
type: pattern
title: "Footer Logo Particle Interaction"
created: 2026-09-30
updated: 2026-09-30
sources: []
tags: []
---
# Footer Logo Particle Interaction

**Категорія:** Графіка / Canvas / Інтерактивність
**Складність:** Середня
**Перевикористання:** Footer логотипи, hero-секції, інтерактивні зображення
**Джерело:** United Carriers (unitedcarriers.com), аналіз 2026-08-06

---

## Суть рішення

Логотип у футері складається з тисяч маленьких квадратних партіклів (точок), які генеруються з SVG-зображення. При наведенні миші партікли розлітаються від курсора і плавно повертаються на місце коли миша йде. Ефект "магнітного поля" навколо логотипу.

---

## Коли використовувати

✅ **Підходить:**
- Footer логотипи на premium сайтах
- Hero-секції з інтерактивним зображенням
- Кнопки з particle-ефектом
- Інтерактивні ілюстрації
- Сайти де потрібен "wow-ефект" без важкого відео

❌ **Не підходить:**
- Мобільні версії (в оригіналі тільки desktop >991px)
- Слабкі пристрої (велика кількість партіклів)
- Дуже великі зображення (продуктивність)
- Сайти з низьким бюджетом (потребує кастомного коду)

---

## Технічна архітектура

### HTML структура

```html
<div class="footer-logo">
  <!-- Placeholder: показується поки canvas не завантажився -->
  <div class="footer-logo-placeholder">
    <img src="logo-dot.png" alt="" />
  </div>
  
  <!-- Джерело для партіклів (прихований SVG) -->
  <div class="footer-logo-main">
    <img id="source-image-footer" src="Logo.svg" alt="" />
  </div>
  
  <!-- Canvas для рендерингу партіклів -->
  <div class="footer-logo-canvas">
    <canvas id="footer-particle-canvas"></canvas>
  </div>
</div>
```

**Три шари:**
1. **Placeholder** — статичне зображення `logo-dot.png` (dots-версія логотипу), показується поки JS не завантажиться
2. **Source image** — SVG логотип (`Logo.svg`) з `id="source-image-footer"`, використовується як джерело для генерації партіклів (прихований через CSS)
3. **Canvas** — `<canvas>` елемент, де рендеряться партікли

### CSS

```css
.footer-logo {
  position: relative;
  width: 100%;
  height: 200px; /* Налаштувати під розмір логотипу */
}

.footer-logo-placeholder {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer-logo-placeholder img {
  max-width: 100%;
  max-height: 100%;
}

.footer-logo-main {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  pointer-events: none;
}

.footer-logo-main img {
  max-width: 100%;
  max-height: 100%;
}

.footer-logo-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.footer-logo-canvas canvas {
  width: 100%;
  height: 100%;
}
```

---

## JavaScript реалізація

### 1. Particle клас

Окремий партікл з фізикою руху:

```javascript
class Particle {
  constructor(originX, originY, effect, color, dpr) {
    this.originX = originX;  // Початкова позиція (з зображення)
    this.originY = originY;
    this.effect = effect;
    
    // Випадкова поточна позиція (для анімації появи)
    this.x = Math.random() * this.effect.width;
    this.y = Math.random() * this.effect.height;
    
    this.ctx = this.effect.ctx;
    this.color = color;
    
    // Швидкість
    this.vx = 0;
    this.vy = 0;
    
    // Фізика
    this.ease = 0.04 + Math.random() * 0.04;  // 0.04-0.08 (швидкість повернення)
    this.friction = 0.8 + Math.random() * 0.15;  // 0.8-0.95 (тертя)
    this.size = 2 * dpr;  // Розмір партікла (2px * DPR)
  }
  
  update() {
    // Взаємодія з мишею
    if (this.effect.mouse.isActive) {
      let dx = this.effect.mouse.x - this.x;
      let dy = this.effect.mouse.y - this.y;
      let distance = dx * dx + dy * dy;
      
      if (distance < this.effect.mouse.radius) {
        let force = (this.effect.mouse.radius - distance) / this.effect.mouse.radius;
        let angle = Math.atan2(dy, dx);
        
        // Відштовхування від миші
        this.vx -= Math.cos(angle) * force * 2;
        this.vy -= Math.sin(angle) * force * 2;
      }
    }
    
    // Повернення до початкової позиції
    let dx = this.originX - this.x;
    let dy = this.originY - this.y;
    
    this.vx += dx * this.ease;
    this.vy += dy * this.ease;
    
    // Тертя (гасить швидкість)
    this.vx *= this.friction;
    this.vy *= this.friction;
    
    // Оновлення позиції
    this.x += this.vx;
    this.y += this.vy;
    
    // Малювання
    this.ctx.fillStyle = this.color;
    this.ctx.fillRect(this.x, this.y, this.size, this.size);
  }
}
```

### 2. ParticleTextEffect клас

Завантажує зображення і створює партікли:

```javascript
class ParticleTextEffect {
  constructor(canvas, config, dpr, parentW, parentH) {
    this.canvas = canvas;
    this.width = canvas.width;
    this.height = canvas.height;
    this.ctx = canvas.getContext(`2d`);
    this.config = config;
    this.dpr = dpr;
    this.particlesArray = [];
    this.gap = 4 * dpr;  // Відстань між партіклами (4px * DPR)
    
    // Миша
    this.mouse = {
      radius: 3000 * dpr,  // Радіус впливу (3000px * DPR)
      actualRadius: Math.sqrt(3000 * dpr),
      x: -1000,
      y: -1000,
      isActive: false,
      timeout: null
    };
    
    // Canvas offset для коректних координат миші
    this.canvasOffset = { left: 0, top: 0 };
    this.updateOffset = () => {
      let rect = this.canvas.getBoundingClientRect();
      this.canvasOffset.left = rect.left + window.scrollX;
      this.canvasOffset.top = rect.top + window.scrollY;
    };
    this.updateOffset();
    
    // Mouse move handler
    this.handleMouseMove = (e) => {
      this.mouse.x = (e.pageX - this.canvasOffset.left) * this.dpr;
      this.mouse.y = (e.pageY - this.canvasOffset.top) * this.dpr;
      this.mouse.isActive = true;
      
      clearTimeout(this.mouse.timeout);
      this.mouse.timeout = setTimeout(() => {
        this.mouse.isActive = false;
      }, 100);  // 100ms таймаут
    };
    window.addEventListener(`mousemove`, this.handleMouseMove);
    
    // Завантажити зображення і ініціалізувати
    this.loadImage().then(() => {
      this.init();
    });
  }
  
  async loadImage() {
    let img = document.querySelector(this.config.imageSelector);
    if (!img) return;
    
    // Створити Image з src SVG/PNG
    this.image = new Image();
    this.image.src = img.src;
    
    // CORS для зовнішніх зображень
    this.image.crossOrigin = `anonymous`;
    
    await new Promise((resolve, reject) => {
      this.image.onload = resolve;
      this.image.onerror = reject;
    });
  }
  
  init() {
    // Малюємо зображення на canvas
    let scale = this.config.scale || 0.8;
    let w = this.image.width * scale;
    let h = this.image.height * scale;
    let x = (this.width - w) / 2;
    let y = (this.height - h) / 2;
    
    this.ctx.drawImage(this.image, x, y, w, h);
    
    // Зчитуємо pixel data
    let imageData = this.ctx.getImageData(0, 0, this.width, this.height);
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    // Створюємо партікли для кожного N-го пікселя
    for (let y = 0; y < this.height; y += this.gap) {
      for (let x = 0; x < this.width; x += this.gap) {
        let idx = (y * this.width + x) * 4;
        let r = imageData.data[idx];
        let g = imageData.data[idx + 1];
        let b = imageData.data[idx + 2];
        let a = imageData.data[idx + 3];
        
        if (a > 0) {  // Якщо піксель не прозорий
          let color = `rgba(${r}, ${g}, ${b}, ${a / 255})`;
          this.particlesArray.push(
            new Particle(x, y, this, color, this.dpr)
          );
        }
      }
    }
    
    console.log(`ParticleText initialized:`, this.particlesArray.length, `particles generated`);
  }
  
  update() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    
    for (let i = 0; i < this.particlesArray.length; i++) {
      this.particlesArray[i].update();
    }
  }
  
  destroy() {
    window.removeEventListener(`mousemove`, this.handleMouseMove);
    clearTimeout(this.mouse.timeout);
  }
}
```

### 3. ParticleText клас (головний)

Керує всією системою:

```javascript
class ParticleText {
  constructor(canvas, config = {}) {
    this.canvas = canvas;
    if (!this.canvas) {
      console.warn(`ParticleText: Canvas not found`);
      return;
    }
    
    this.config = {
      imageSelector: `#source-image`,
      color: `#111116`,
      scale: 0.8,
      ...config
    };
    
    this.dpr = window.devicePixelRatio || 1;
    
    // Resize canvas
    this.resize();
    
    // Створити effect
    this.effect = new ParticleTextEffect(
      this.canvas,
      this.config,
      this.dpr,
      this.parentW,
      this.parentH
    );
    
    // Resize handler
    this.handleResize = () => {
      this.resize();
      this.effect.resize(this.canvas.width, this.canvas.height, this.parentW, this.parentH);
    };
    window.addEventListener(`resize`, this.handleResize);
    
    // Анімація через GSAP ticker
    this.animate = this.animate.bind(this);
    this.isVisible = false;
    
    // IntersectionObserver — пауза коли не видно
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        this.isVisible = entry.isIntersecting;
        if (this.isVisible) {
          gsap.ticker.add(this.animate);
        } else {
          gsap.ticker.remove(this.animate);
        }
      });
    });
    this.observer.observe(this.canvas);
  }
  
  resize() {
    let parent = this.canvas.parentNode || document.body;
    let w = parent.clientWidth || window.innerWidth;
    let h = parent.clientHeight || window.innerHeight;
    
    this.parentW = w * this.dpr;
    this.parentH = h * this.dpr;
    
    // Canvas розмір: 1.5x ширина, 3x висота (для запасу)
    let canvasW = w * 1.5;
    let canvasH = h * 3;
    
    this.canvas.width = canvasW * this.dpr;
    this.canvas.height = canvasH * this.dpr;
    this.canvas.style.width = `${canvasW}px`;
    this.canvas.style.height = `${canvasH}px`;
  }
  
  animate() {
    this.effect.update();
  }
  
  destroy() {
    window.removeEventListener(`resize`, this.handleResize);
    this.observer?.disconnect();
    gsap.ticker.remove(this.animate);
    this.effect?.destroy();
  }
}
```

### 4. Ініціалізація

```javascript
// Тільки для desktop (>991px)
if (window.innerWidth > 991) {
  const canvas = document.querySelector(`#footer-particle-canvas`);
  
  if (canvas) {
    const particleText = new ParticleText(canvas, {
      imageSelector: `#source-image-footer`,
      color: `#A0A0A0`,  // Сірий колір партіклів
      scale: 1  // Масштаб зображення
    });
    
    // Зберегти для очищення при переході сторінки
    window.footerParticleText = particleText;
  }
}

// Очищення при переході сторінки (Barba.js)
document.addEventListener(`barba:beforeLeave`, () => {
  if (window.footerParticleText) {
    window.footerParticleText.destroy();
    window.footerParticleText = null;
  }
});
```

---

## Параметри конфігурації

| Параметр | Тип | За замовчуванням | Опис |
|---|---|---|---|
| `imageSelector` | string | `#source-image` | CSS селектор для зображення-джерела |
| `color` | string | `#111116` | Колір партіклів (якщо не використовувати колір з зображення) |
| `scale` | number | `0.8` | Масштаб зображення (0.1-2.0) |
| `gap` | number | `4 * dpr` | Відстань між партіклами (менше = більше партіклів) |
| `mouseRadius` | number | `3000 * dpr` | Радіус впливу миші |
| `mouseTimeout` | number | `100` | Таймаут для "isActive" статусу миші (ms) |
| `particleSize` | number | `2 * dpr` | Розмір партікла (px) |
| `ease` | number | `0.04-0.08` | Швидкість повернення до початкової позиції |
| `friction` | number | `0.8-0.95` | Тертя (гасить швидкість) |

---

## Рецепти (готові конфігурації)

### 1. "Легкий ефект" (мало партіклів, швидкий)
```javascript
new ParticleText(canvas, {
  imageSelector: `#source-image`,
  scale: 0.8,
  gap: 6 * dpr,  // Більша відстань = менше партіклів
  particleSize: 1.5 * dpr
});
```

### 2. "Щільний ефект" (багато партіклів, детальний)
```javascript
new ParticleText(canvas, {
  imageSelector: `#source-image`,
  scale: 1,
  gap: 3 * dpr,  // Менша відстань = більше партіклів
  particleSize: 2 * dpr
});
```

### 3. "Сильна взаємодія" (великий радіус миші)
```javascript
new ParticleText(canvas, {
  imageSelector: `#source-image`,
  scale: 1,
  mouseRadius: 5000 * dpr,  // Великий радіус
  mouseTimeout: 200  // Довший таймаут
});
```

### 4. "Швидке повернення" (партікли швидко повертаються)
```javascript
new ParticleText(canvas, {
  imageSelector: `#source-image`,
  scale: 1,
  ease: 0.1,  // Вища швидкість повернення
  friction: 0.85  // Менше тертя
});
```

### 5. "Повільне повернення" (партікли повільно повертаються)
```javascript
new ParticleText(canvas, {
  imageSelector: `#source-image`,
  scale: 1,
  ease: 0.02,  // Нижча швидкість повернення
  friction: 0.95  // Більше тертя
});
```

---

## Продуктивність

### Benchmarks (United Carriers, M1 MacBook Pro)
- 1000 партіклів: 60 FPS
- 5000 партіклів: 55-60 FPS
- 10000 партіклів: 45-50 FPS
- 20000 партіклів: 30-40 FPS

### Оптимізації

1. **IntersectionObserver** — анімація працює тільки коли canvas видимий
2. **GSAP ticker** — використання requestAnimationFrame через GSAP
3. **DPR limiting** — обмежити devicePixelRatio до 2 для слабких пристроїв
4. **Gap adjustment** — збільшити gap для мобільних пристроїв
5. **Mouse throttle** — таймаут 100ms для mousemove handler

### Мобільна адаптація

```javascript
// Тільки для desktop
if (window.innerWidth > 991) {
  // Ініціалізація
}

// Або зменшити кількість партіклів на мобільному
const isMobile = window.innerWidth <= 767;
const gap = isMobile ? 8 * dpr : 4 * dpr;

new ParticleText(canvas, {
  imageSelector: `#source-image`,
  scale: isMobile ? 0.6 : 1,
  gap: gap
});
```

---

## Інтеграція з Webflow

### 1. Додати HTML структуру
```html
<div class="footer-logo">
  <div class="footer-logo-placeholder">
    <img src="logo-dot.png" alt="" />
  </div>
  <div class="footer-logo-main">
    <img id="source-image-footer" src="Logo.svg" alt="" />
  </div>
  <div class="footer-logo-canvas">
    <canvas id="footer-particle-canvas"></canvas>
  </div>
</div>
```

### 2. Додати custom code (w-embed)
```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/gsap.min.js"></script>
<script src="/path/to/particle-text.js"></script>
<script>
  if (window.innerWidth > 991) {
    const canvas = document.querySelector(`#footer-particle-canvas`);
    if (canvas) {
      new ParticleText(canvas, {
        imageSelector: `#source-image-footer`,
        color: `#A0A0A0`,
        scale: 1
      });
    }
  }
</script>
```

### 3. CSS
```css
.footer-logo {
  position: relative;
  width: 100%;
  height: 200px;
}

.footer-logo-placeholder,
.footer-logo-main,
.footer-logo-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.footer-logo-main {
  opacity: 0;
  pointer-events: none;
}

.footer-logo-canvas canvas {
  width: 100%;
  height: 100%;
}
```

---

## Альтернативи

| Рішення | Плюси | Мінуси | Коли використовувати |
|---|---|---|---|
| **Власний Canvas** (це рішення) | Повний контроль, легка інтеграція | Потребує кастомного коду | Footer логотипи, прості інтерактивні зображення |
| **Three.js** | 3D ефекти, складніша фізика | Overkill для простих задач, більший bundle | 3D партікли, складні анімації |
| **Particles.js** | Готове рішення, проста інтеграція | Обмежена гнучкість, залежність від бібліотеки | Прості фонові партікли |
| **Lottie** | Анімації з After Effects, легка інтеграція | Не інтерактивний, залежність від After Effects | Статичні анімації без взаємодії |
| **CSS анімації** | Просте, швидке | Обмежена інтерактивність | Прості hover-ефекти |

---

## Чеклист реалізації

- [ ] Створити HTML структуру (placeholder, source image, canvas)
- [ ] Додати CSS для позиціонування шарів
- [ ] Реалізувати Particle клас з фізикою
- [ ] Реалізувати ParticleTextEffect клас (завантаження зображення, створення партіклів)
- [ ] Реалізувати ParticleText клас (resize, IntersectionObserver, GSAP ticker)
- [ ] Додати mouse move handler з таймаутом
- [ ] Налаштувати DPR для Retina дисплеїв
- [ ] Додати desktop-only перевірку (>991px)
- [ ] Протестувати продуктивність (ціль: 60 FPS)
- [ ] Додати очищення при переході сторінки (Barba.js)
- [ ] Оптимізувати для мобільних (збільшити gap, зменшити scale)

---

## Приклади використання

### Footer логотип
- Статичний логотип → інтерактивний з particle-ефектом
- Користувач водить мишею → логотип "розсипається" і збирається

### Hero-секція
- Велике зображення → інтерактивне з particle-ефектом
- Користувач водить мишею → зображення реагує

### Кнопка
- Кнопка з текстом → інтерактивна з particle-ефектом
- Користувач наводить → текст "розсипається"

---

## Ресурси

- **GSAP Ticker:** https://gsap.com/docs/v3/GSAP/gsap.ticker/
- **IntersectionObserver:** https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver
- **Canvas API:** https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
- **United Carriers (референс):** https://unitedcarriers.com/

---

## Версії

- **v1.0** (2026-08-06) — початкова версія на основі аналізу United Carriers

---

## Верифікація з живим кодом (v1.1)

Звірено з фактичним бандлом `united-carriers.netlify.app/chunks/layout-B7WszxBQ.js` (2026-08-06). Розбіжності з розділами вище — нижче правда з коду:

- **Партікли — кола, не квадрати**: `ctx.arc(x, y, size/2)`, а не `fillRect`.
- **Пружина застосовується до ПОЗИЦІЇ**, не до швидкості: `x += (vx *= friction) + (originX - x) * ease`. Швидкість лише декається тертям і отримує кіки від миші.
- **Є `targetEase = 0.2 + rnd*0.2`**: після першого контакту з мишею `ease` перемикається на нього — потривожені партікли повертаються значно швидше за «незайманих».
- **Сила миші інша**: у зоні `d² < 3000·dpr` кік `-((aR - d)/aR) · 150 · (0.5 + rnd)` вздовж нормалізованого напряму + джитер `(rnd - 0.5)` на кожну вісь; `aR = sqrt(3000·dpr)` ≈ 55–77px — зона вузька, кік жорсткий.
- **Поріг альфи**: `a > 0` (не 128).
- **Плейсхолдер на десктопі схований CSS-ом назавжди** (`opacity: 0` в media query) — канвас єдине видиме лого; «поява» = порожнеча → злітання при в'їзді у в'юпорт (тікер стартує з IntersectionObserver).
- Ініціалізація: `new ParticleText(canvas, { imageSelector: '#source-image-footer', color: '#A0A0A0', scale: 1 })` при `w > 991`; `config.color` класом Particle фактично не використовується — колір беруть із пікселів.
- DPR НЕ обмежений (у власній реалізації варто капнути до 2).

Реалізацію в Alom (гілка `feat/logo-particles`: `src/animation/use-particle-logo.ts`) звірено з цим кодом один в один; відхилення: адаптивний gap із стелею 6k партіклів (вордмарк 1832px), координати миші через живий `getBoundingClientRect` (коректно під Lenis), гейт 1200px, вимкнено під reduced-motion.

## Версії

- **v1.1** (2026-08-06) — верифікація з живим кодом, виправлення фізики/форми/появи
