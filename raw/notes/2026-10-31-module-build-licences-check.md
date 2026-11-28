# 2026-10-31 — module.build: чи можна продавати за всіма ліцензіями (перевірка)

Богдан: «По всіх ліцензіях я можу продавати продукт?» (після деплою `c80e922`).

Перевірено 2026-10-31 (Claude, не юрист):
- `~/module.build-next`: свого LICENSE нема, `private: true`. `package-lock.json`: 641 MIT, 46 ISC, 34 Apache-2.0,
  22 BSD, 13 MPL-2.0 (12 — lightningcss, лише для збірки; mediabunny — у продукті, не змінений), dompurify
  MPL-2.0 OR Apache-2.0, jszip MIT OR GPL-3.0, OFL-1.1 — шрифти Geist; khroma, fuzzy, duck — без поля license,
  тягнуться з excalidraw/mermaid/mammoth. GPL/AGPL без вибору — нема. `desktop/package-lock.json` — лише MIT/ISC/BSD/
  Apache/WTFPL (WTFPL — інструменти збірки).
- `vendor/render-wasm` — рендер Penpot 2.18.3 (MPL-2.0) з нашим патчем `source/penpot-2.18.3.patch`; README:
  «internal test bundle, not a reviewed public distribution package». Вікно About посилається на github Penpot і текст
  MPL, на наш патч — ні. Публічного репозиторію нема (відкладено 2026-10-09).
- `packages/app/src/ui/icons.tsx`: 8 місць з коментарем, що іконку взято з Penpot (locate.svg, flex-grid.svg, svg.svg,
  fit-content, reorder, easing…). 147 файлів коду згадують Penpot — переважно «як у Penpot» (логіку перенесено); чи
  десь скопійовано код дослівно, файл за файлом не перевіряв.
- ADE (`~/projects/thinkrail`, форк CommanderTvis/thinkrail): LICENSE Apache-2.0, NOTICE нема;
  `@earendil-works/pi-coding-agent` MIT. `packages/server/src/agent/claudeCode.ts` перед запуском `claude` прибирає
  `ANTHROPIC_API_KEY` і `ANTHROPIC_AUTH_TOKEN` з оточення.
- Blender (GPL) не постачаємо; `packages/bridge/blender/render_scene.py` і `mb.py` імпортують `bpy`. Blender FAQ:
  скрипти з API Blender, якщо їх поширюють, — під GPL; продавати їх можна.
- Anthropic, https://code.claude.com/docs/en/legal-and-compliance (прочитано 2026-10-31): Claude Code у продукті —
  Commercial Terms, бінарник не змінювати й не обмежувати вбудовані способи входу (зокрема власний API-ключ
  користувача); кожен входить своїм ключем або підпискою; не платити, не перепродавати, не посередничати в
  використанні; не пропускати запити через підписки Free/Pro/Max/Ultra за користувачів; свій API-ключ для своїх
  користувачів — можна, якщо платить власник ключа й не перепродає. Назви й лого Anthropic/Claude Code — лише текстом
  «працює з Claude Code»; інше — за Trademark Guidelines з письмовим дозволом.
- OpenAI: правил для сторонніх продуктів, що запускають Codex з входом ChatGPT, не знайшов (developers.openai.com/codex/auth
  описує лише способи входу).
