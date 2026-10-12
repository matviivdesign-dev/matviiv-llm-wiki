---
type: pattern
title: "WebGL відео-композитинг з pixelation-ефектом"
created: 2026-09-30
updated: 2026-09-30
sources: []
tags: []
---
# WebGL відео-композитинг з pixelation-ефектом

**Категорія:** Графіка / WebGL / Анімації
**Складність:** Висока
**Перевикористання:** Premium marketing sites, real estate, artistic portfolios
**Джерело:** Son Daven (sondaven.com), аналіз 2026-08-05

---

## Суть рішення

Створення "живих картин" — композитинг статичних зображень і відео з художнім pixelation-ефектом через власний WebGL-рендерер. Дозволяє накладати рухомі шари (птахи, хмари, вівці) на статичний фон (гори) з контролем над контрастом, прозорістю і сіткою пікселізації.

---

## Коли використовувати

✅ **Підходить:**
- Premium marketing сайти (real estate, готелі, архітектура)
- Художні портфоліо з унікальним візуальним стилем
- Hero-секції, де потрібен "wow-ефект"
- Сайти, де важливий artistic direction (Awwwards-level)

❌ **Не підходить:**
- Звичайні комерційні сайти (overkill)
- Мобільні додатки (WebGL підтримка обмежена)
- Проєкти з обмеженим бюджетом (складна реалізація)
- Контент-сайти з великою кількістю сторінок (важко масштабувати)

---

## Технічна архітектура

### 1. WebGL Canvas замість `<img>`/`<video>`

```javascript
const canvas = document.querySelector("[data-scene]");
const gl = canvas.getContext("webgl", {
  alpha: true,              // Прозорий фон для композитингу
  antialias: false,         // Вимкнено для pixelation-ефекту
  premultipliedAlpha: false,
  preserveDrawingBuffer: false,
  powerPreference: "high-performance"
});
```

### 2. Шейдери

**Вершинний шейдер** — стандартний fullscreen quad:
```glsl
attribute vec2 a_position;
attribute vec2 a_texCoord;
varying vec2 v_texCoord;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
  v_texCoord = a_texCoord;
}
```

**Фрагментний шейдер** — pixelation + контраст + композитинг:
```glsl
precision highp float;

uniform sampler2D u_texture;
uniform vec2 u_resolution;
uniform vec2 u_texSize;
uniform vec2 u_gridSize;          // Кількість квадратів (x, y)
uniform float u_minWidth;         // Мін. розмір квадрата
uniform float u_maxWidth;         // Макс. розмір квадрата
uniform float u_threshold;        // Поріг яскравості
uniform float u_gamma;            // Гамма-корекція
uniform float u_blackPoint;       // Чорна точка (контраст)
uniform float u_whitePoint;       // Біла точка (контраст)
uniform vec3 u_bgColor;           // Колір фону
uniform vec3 u_fillColor;         // Колір заповнення
uniform float u_bgOpacity;        // Прозорість фону
uniform float u_fillOpacity;      // Прозорість заповнення
uniform vec4 u_bounds;            // Межі області (x, y, width, height)

varying vec2 v_texCoord;

void main() {
  // Перевірка меж
  if (v_texCoord.x < u_bounds.x || v_texCoord.x > u_bounds.z ||
      v_texCoord.y < u_bounds.y || v_texCoord.y > u_bounds.w) {
    discard;
  }
  
  // Координати всередині області
  vec2 localCoord = (v_texCoord - vec2(u_bounds.x, u_bounds.y)) / 
                    vec2(u_bounds.z - u_bounds.x, u_bounds.w - u_bounds.y);
  
  // Визначаємо позицію в сітці
  vec2 gridPos = floor(localCoord * u_gridSize);
  vec2 cellCoord = fract(localCoord * u_gridSize);
  
  // Мапимо на текстуру
  vec2 texCoord = (gridPos + cellCoord) / u_gridSize;
  
  // Читаємо колір
  vec4 texColor = texture2D(u_texture, texCoord);
  
  // Застосовуємо blackPoint/whitePoint (контраст)
  float brightness = dot(texColor.rgb, vec3(0.299, 0.587, 0.114));
  brightness = (brightness - u_blackPoint) / (u_whitePoint - u_blackPoint);
  brightness = pow(clamp(brightness, 0.0, 1.0), u_gamma);
  
  // Вирішуємо, чи показувати піксель
  if (brightness > u_threshold) {
    gl_FragColor = vec4(u_bgColor, u_bgOpacity);
  } else {
    gl_FragColor = vec4(texColor.rgb * u_fillColor, u_fillOpacity);
  }
}
```

### 3. Система шарів

Кожен шар — об'єкт з типом, джерелом і конфігурацією:

```javascript
const layers = [
  {
    type: "image",
    src: "mountains.avif",
    config: {
      x: "0%", y: "40%",
      width: "100%", height: "60%",
      blackPoint: 25,
      whitePoint: 200,
      threshold: 255,
      bgOpacity: 1,
      fillOpacity: 1
    }
  },
  {
    type: "video",
    sources: [{src: "birds.mp4", type: "video/mp4"}],
    config: {
      x: "-33%", y: "30%",
      width: "33%", height: "33vw",
      blackPoint: 255,      // Інверсія — тільки світлі частини
      whitePoint: 0,
      threshold: 255,
      xSquares: 150,
      ySquares: 100
    }
  }
];
```

### 4. Ініціалізація текстур

**Для зображень:**
```javascript
function loadImage(src, config) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      resolve({type: "image", el: img, tex: texture, config, width: img.width, height: img.height});
    };
    img.src = src;
  });
}
```

**Для відео:**
```javascript
function loadVideo(sources, config) {
  return new Promise((resolve) => {
    const video = document.createElement("video");
    video.crossOrigin = "anonymous";
    video.muted = true;
    video.autoplay = false;
    video.loop = config.loop !== false;
    video.playsInline = true;
    video.preload = "auto";
    
    // Додаємо джерела (MP4 + WebM fallback)
    sources.forEach(({src, type}) => {
      const source = document.createElement("source");
      source.src = src;
      if (type) source.type = type;
      video.appendChild(source);
    });
    
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    
    let isReady = false;
    const layer = {type: "video", el: video, tex: texture, config, isReady: () => isReady, width: 1920, height: 1080};
    
    const onReady = () => {
      if (!isReady) {
        isReady = true;
        layer.width = video.videoWidth || 1920;
        layer.height = video.videoHeight || 1080;
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
        resolve(layer);
      }
    };
    
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("canplay", onReady);
    video.addEventListener("error", onReady);
    video.load();
    
    // Timeout fallback
    setTimeout(() => {
      if (!isReady) {
        isReady = true;
        resolve(layer);
      }
    }, 5000);
  });
}
```

### 5. Рендер-цикл

```javascript
function render() {
  if (!isVisible) return;
  
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  
  layers.forEach((layer) => {
    if (layer.type === "video" && !layer.isReady()) return;
    
    // Оновлюємо текстуру для відео
    if (layer.type === "video") {
      const currentTime = layer.el.currentTime;
      if (currentTime !== layer.lastVideoTime) {
        layer.lastVideoTime = currentTime;
        gl.bindTexture(gl.TEXTURE_2D, layer.tex);
        try {
          gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, layer.el);
        } catch (e) {
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, layer.el);
        }
      }
    }
    
    // Встановлюємо uniform-параметри
    gl.bindTexture(gl.TEXTURE_2D, layer.tex);
    gl.uniform2f(uTexSize, layer.width, layer.height);
    gl.uniform2f(uGridSize, layer.config.xSquares || 100, layer.config.ySquares || 100);
    gl.uniform1f(uMinW, layer.config.minSquareWidth || 1);
    gl.uniform1f(uMaxW, layer.config.maxSquareWidth || 1);
    gl.uniform1f(uThr, layer.config.threshold || 255);
    gl.uniform1f(uGam, layer.config.gamma || 1);
    gl.uniform1f(uBP, layer.config.blackPoint || 0);
    gl.uniform1f(uWP, layer.config.whitePoint || 255);
    gl.uniform1f(uBgOpacity, layer.config.bgOpacity || 1);
    gl.uniform1f(uFillOpacity, layer.config.fillOpacity || 1);
    gl.uniform4f(uBounds, layer.config.x, layer.config.y, 
                 layer.config.x + layer.config.width, layer.config.y + layer.config.height);
    
    // Рендеримо
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  });
  
  requestAnimationFrame(render);
}
```

### 6. Анімація через GSAP

```javascript
// Анімація параметрів при скролі
const timeline = gsap.timeline({
  scrollTrigger: {
    trigger: element,
    start: "top bottom",
    end: "bottom top",
    scrub: true
  }
});

timeline.to(layer.config, {
  x: "-30%",
  ease: "none"
}, 0);

timeline.to(layer.config, {
  blackPoint: 45,
  whitePoint: 175,
  ease: "none"
}, 0);

// Циклічна анімація (постійний рух)
const loop = gsap.timeline({repeat: -1});
loop.to(layer.config, {
  x: "100%",
  duration: 5,
  ease: "none"
});
```

### 7. Оптимізація

**IntersectionObserver** — пауза коли не видно:
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      if (!isVisible) {
        isVisible = true;
        layers.forEach(l => l.type === "video" && l.el.play());
        requestAnimationFrame(render);
      }
    } else {
      isVisible = false;
      layers.forEach(l => l.type === "video" && l.el.pause());
    }
  });
}, {threshold: 0.01, rootMargin: "20% 0px 20% 0px"});

observer.observe(canvas);
```

**ResizeObserver** — адаптивний рендеринг:
```javascript
const resizeObserver = new ResizeObserver((entries) => {
  const entry = entries[0];
  if (!entry) return;
  
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(entry.contentRect.width * dpr);
  const height = Math.round(entry.contentRect.height * dpr);
  
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(uResolution, width, height);
  }
});

resizeObserver.observe(canvas);
```

---

## Параметри шейдера (design tokens)

| Параметр | Діапазон | Ефект | Приклад використання |
|---|---|---|---|
| `blackPoint` | 0-255 | Нижня межа контрасту | 255 = інверсія, 0 = норма |
| `whitePoint` | 0-255 | Верхня межа контрасту | 0 = інверсія, 255 = норма |
| `threshold` | 0-255 | Поріг "видимості" | 255 = все видно, 128 = тільки темне |
| `gamma` | 0.1-3.0 | Гамма-корекція | 1.0 = норма, 2.0 = темніше |
| `xSquares` | 10-300 | Кількість квадратів по X | 150 = дрібна сітка |
| `ySquares` | 10-300 | Кількість квадратів по Y | 100 = дрібна сітка |
| `bgOpacity` | 0-1 | Прозорість фону | 0 = прозорий, 1 = непрозорий |
| `fillOpacity` | 0-1 | Прозорість заповнення | 1 = повна видимість |
| `minSquareWidth` | 0.1-10 | Мін. розмір квадрата | Варіативність сітки |
| `maxSquareWidth` | 0.1-10 | Макс. розмір квадрата | Варіативність сітки |

---

## Рецепти (готові конфігурації)

### 1. "Тільки силуети" (для овець, людей)
```javascript
{
  blackPoint: 15,
  whitePoint: 255,
  threshold: 255,
  xSquares: 200,
  ySquares: 150
}
```
Ефект: видимі тільки найтемніші частини (силуети).

### 2. "Інверсія" (для птахів на темному фоні)
```javascript
{
  blackPoint: 255,
  whitePoint: 0,
  threshold: 255,
  xSquares: 150,
  ySquares: 100
}
```
Ефект: видимі тільки світлі частини (білі птахи на темному небі).

### 3. "Чіткі контури" (для дерев, архітектури)
```javascript
{
  blackPoint: 55,
  whitePoint: 175,
  threshold: 255,
  xSquares: 150,
  ySquares: 100
}
```
Ефект: середній контраст, чіткі контури об'єктів.

### 4. "М'який перехід" (для хмар, води)
```javascript
{
  blackPoint: 25,
  whitePoint: 255,
  threshold: 255,
  gamma: 1.5,
  xSquares: 100,
  ySquares: 75
}
```
Ефект: м'які переходи, менш різка сітка.

### 5. "Повна видимість" (для фонових зображень)
```javascript
{
  blackPoint: 0,
  whitePoint: 255,
  threshold: 255,
  bgOpacity: 1,
  fillOpacity: 1
}
```
Ефект: звичайне зображення без pixelation.

---

## Інфраструктура

### Відео-формати
- **MP4 (H.264)** — універсальний, підтримується всіма браузерами
- **HEVC (H.265)** — краща компресія, але обмежена підтримка (Safari, Chrome 108+)
- **WebM (VP9)** — fallback для Firefox

Рекомендація: надавати MP4 + HEVC для кращої компресії.

### Зображення-формати
- **AVIF** — найкраща компресія, підтримка 90%+
- **WebP** — fallback для старих браузерів
- **PNG** — тільки для прозорості

### Хостинг
- Власний домен для відео (наприклад, `assets.yoursite.com`)
- Cloudflare CDN з кешуванням (7 днів для відео)
- Webflow Assets для зображень (автоматичний ресайз)

---

## Продуктивність

### Benchmarks (Son Daven, M1 MacBook Pro)
- 6 шарів (2 зображення + 4 відео): 60 FPS
- 10 шарів (3 зображення + 7 відео): 55-60 FPS
- 15 шарів: 45-50 FPS

### Оптимізації
1. **IntersectionObserver** — пауза відео коли не видно
2. **ResizeObserver** — рендеринг тільки при зміні розміру
3. **Texture caching** — не перестворювати текстури
4. **Video preload** — `preload="auto"` для миттєвого старту
5. **DPR limiting** — обмежити devicePixelRatio до 2
6. **Layer skipping** — пропускати шари на мобільному (`skip: true`)

### Мобільна адаптація
```javascript
const isDesktop = window.innerWidth >= 992;

const layers = [
  {
    type: "video",
    skip: !isDesktop,  // Пропускаємо на мобільному
    sources: [{src: "birds.mp4"}]
  }
];
```

---

## Інтеграція з Webflow

### 1. Додати canvas елемент
```html
<div data-scene="hero" class="scene-container">
  <canvas data-scene-canvas></canvas>
</div>
```

### 2. Додати custom code (w-embed)
```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14/dist/ScrollTrigger.min.js"></script>
<script src="/path/to/webgl-compositor.js"></script>
<script>
  gsap.registerPlugin(ScrollTrigger);
  
  // Ініціалізація сцени
  const scene = new WebGLCompositor(document.querySelector("[data-scene='hero']"), [
    {type: "image", src: "mountains.avif", config: {...}},
    {type: "video", sources: [{src: "birds.mp4"}], config: {...}}
  ]);
  
  // Анімація
  scene.animate(0, {x: "-30%"}, {scrollTrigger: {...}});
</script>
```

### 3. CSS
```css
.scene-container {
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.scene-container canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
```

---

## Альтернативи

| Рішення | Плюси | Мінуси | Коли використовувати |
|---|---|---|---|
| **Власний WebGL** (це рішення) | Повний контроль, максимальна продуктивність | Складна реалізація, потрібен WebGL-експерт | Premium проєкти з унікальним стилем |
| **Three.js** | Велика екосистема, готові ефекти | Overkill для простих сцен, більший bundle | 3D-сцени з моделями, освітленням |
| **Spline** | No-code 3D-редактор, простий імпорт | Обмежений контроль, залежність від платформи | Прості 3D-сцени без кастомних шейдерів |
| **Slater.app** | Спеціалізований для нерухомості | Платний, обмежена гнучкість | Real estate проєкти |
| **CSS + `<video>`** | Просто, швидко | Немає pixelation, обмежений композитинг | Звичайні сайти без artistic effects |

---

## Чеклист реалізації

- [ ] Створити WebGL canvas з правильними параметрами (alpha, antialias)
- [ ] Написати вершинний і фрагментний шейдери
- [ ] Реалізувати систему шарів (image/video)
- [ ] Додати завантаження текстур (зображення + відео)
- [ ] Реалізувати рендер-цикл з requestAnimationFrame
- [ ] Додати IntersectionObserver для паузи
- [ ] Додати ResizeObserver для адаптивності
- [ ] Інтегрувати з GSAP для анімації параметрів
- [ ] Налаштувати fallback для мобільних (skip layers)
- [ ] Оптимізувати відео-формати (MP4 + HEVC)
- [ ] Додати кешування на CDN
- [ ] Протестувати продуктивність (60 FPS на десктопі)

---

## Приклади використання

### Hero секція з "живою картиною"
- Фон: статичне зображення гір
- Шари: птахи, хмари, вівці (відео)
- Ефект: pixelation з анімацією при скролі

### About секція з crossfade
- Два відео-шари (літо/зима)
- Анімація blackPoint/whitePoint для crossfade
- Таби для перемикання сезонів

### Footer з атмосферним відео
- Фон: гори (зображення)
- Шари: вівці, птахи (відео)
- Ефект: м'який pixelation з низькою прозорістю

---

## Ресурси

- **WebGL Fundamentals:** https://webglfundamentals.org/
- **The Book of Shaders:** https://thebookofshaders.com/
- **GSAP ScrollTrigger:** https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- **Son Daven (референс):** https://sondaven.com/

---

## Версії

- **v1.0** (2026-08-05) — початкова версія на основі аналізу Son Daven
