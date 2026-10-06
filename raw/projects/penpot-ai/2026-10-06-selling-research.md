# penpot-ai — дослідження: чи можна продавати (2026-10-06)

Сесія Claude Code `d64818de` (запущена з `~/matviiv-llm-wiki`). Без секретів.
Формат: запит Богдана → що перевірено локально → що знайдено в джерелах (з датами й посиланнями) →
висновок, який Claude дав Богдану. Це не юридична консультація; юриста не питали.

## Запит

Богдан: «досліди чи я можу продавати potpot», одразу уточнив: «penpot». Мається на увазі penpot-ai —
його локальний Penpot з AI-чатом і переробленим інтерфейсом.

## Що перевірено локально (2026-10-06)

- Код: `~/penpot`, remote `github.com/matviivdesign-dev/penpot-ai` (приватний). Файлу `LICENSE` немає
  ні в корені, ні в `plugins/ai-chat-src`.
- **Змінені файли Penpot** (те, що MPL називає Modifications):
  - `plugins/ai-chat-src/penpot-frontend/penpot-2.18.1.patch` — 27 файлів Penpot у `common/` і
    `frontend/` (токени, змінні як у Figma, панель Variables, sidebar, шорткати, колір-пікер тощо).
    README цієї папки вже пише: Penpot, патч і зібраний `plugins/ai-chat/penpot-frontend/` — під
    MPL 2.0, патч є джерелом кожного зміненого файлу.
  - `plugins/ai-chat-src/render-wasm/penpot-2.18.1.patch` — 11 файлів `render-wasm/src/*.rs`.
- **Файли з офіційного MCP-плагіна Penpot** (MPL-2.0, за сторінкою архітектури wiki):
  `src/initial_instructions.md`, `src/penpot-mcp-runtime.txt` (мініфікований рантайм),
  `src/penpot-plugin-styles.css`, типи API (`src/api_types.*`).
- **Власний код** (чат, `engine/`, Animate, Slides, дошки, міст, тести) — нові файли; Penpot
  підключається через nginx-інжект і API плагінів, Penpot-образи не змінюються. Повного аудиту
  кожного файлу на скопійований код Penpot не робили.
- **npm-залежності** (поле `license` у `node_modules/*/package.json`): MIT — `@anthropic-ai/sdk`,
  `@excalidraw/excalidraw`, `@modelcontextprotocol/sdk`, `@xzdarcy/react-timeline-editor`, `gifenc`,
  `js-yaml`, `react`, `react-dom`, `ws`; MPL-2.0 — `mediabunny`. Транзитивні залежності не перевіряли.
  GSAP свідомо не взято, бо його ліцензія забороняє інструменти для створення анімацій.
- **Образи** в `docker-compose.yaml`: `penpotapp/frontend`, `backend`, `admin-console`, `mcp`,
  `exporter` (усі `:2.18`), `postgres:15`, `valkey/valkey:8.1`, `sj26/mailcatcher`, `node:22-alpine`.
- **Міст «підписка»** запускає `claude -p`, тобто Claude Code, встановлений у користувача, з його ж
  входом. Провайдер «API-ключ» тримає ключ у браузері (`dangerouslyAllowBrowser`).
- Чужих іконок чи логотипів Figma/Pencil пошук за ключовими словами не знайшов (неповна перевірка).

## Що знайдено в джерелах (2026-10-06)

### Penpot

- Ліцензія — MPL-2.0, копірайт KALEIDOS SUBSIDIARY SL. У `github.com/penpot/penpot` інших ліцензій
  не видно; папки верхнього рівня серед іншого: `backend`, `common`, `frontend`, `exporter`, `mcp`,
  `render-wasm`, `plugins`.
- `penpotapp/admin-console` на Docker Hub: «License: MPL-2.0», джерело — `github.com/penpot/penpot`.
- Penpot 2.18 (вересень 2026) додав платний план Enterprise; «Penpot says its core product remains
  free, unlimited, and open source» (alternativeto.net). Чи відкритий код Enterprise — не з'ясовано.
- Ціни Penpot у 2026 (вторинні джерела): Professional $0 (до 8 учасників), Unlimited
  $7/користувач/міс (максимум $175/міс), Enterprise $25/користувач (від $950/міс), Private Server
  $50 000/рік.
- **Торгова марка**: PENPOT зареєстрована в USPTO — реєстрація 7726053, подано 2023-08-17,
  зареєстровано 2025-03-18; власник Kaleidos Inc. Sucursal En España (Мадрид); класи 9 і 42
  (програми для дизайну, прототипування, вайтбордів і спільної роботи); комбінована марка (слово +
  три олівці в коробці). Чи є реєстрація в ЄС чи Україні — не перевірено. Окремої публічної політики
  щодо марки в Penpot не знайдено, у Terms пункту про марку нема.
- Penpot Terms: «Most of the modules of Kaleidos' Products & Services are offered under an
  open-source license»; заборона копіювати й декомпілювати стосується їхніх продуктів, «except in
  those circumstances authorized by law», а для open-source модулів діє їхня ліцензія.
- Офіційний MCP-сервер Penpot (penpot.app/ai/mcp-server): окремий репозиторій заархівовано
  2026-02-03, код влито в основний репо; Claude Desktop чи Cursor через нього читають і змінюють
  файли Penpot.

### MPL-2.0 (mozilla.org/MPL/2.0)

- 1.10 Modifications: «any file in Source Code Form that results from an addition to, deletion
  from, or modification of the contents of Covered Software» (а також новий файл, що містить
  частину Covered Software).
- 2.3: «This License does not grant any rights in the trademarks, service marks, or logos of any
  Contributor».
- 3.2: при поширенні виконуваної форми «such Covered Software must also be made available in Source
  Code Form… and You must inform recipients of the Executable Form how they can obtain a copy».
- 3.3: «You may create and distribute a Larger Work under terms of Your choice, provided that You
  also comply with the requirements of this License».
- 3.4: не можна прибирати чи змінювати ліцензійні повідомлення й копірайти.
- 3.5: «You may choose to offer, and to charge a fee for, warranty, support, indemnity or liability
  obligations».
- Пункту про мережу (як в AGPL) у MPL нема. Чи вважається поширенням JS і WASM, які браузер
  завантажує з сервера, у джерелах не з'ясовано. Claude радить вважати, що так.

### Anthropic (code.claude.com/docs/en/legal-and-compliance, прочитано 2026-10-06)

- «Developers building products or services that interact with Claude's capabilities, including
  those using the Agent SDK, should use API key authentication… Anthropic does not permit
  third-party developers to offer Claude.ai login into their own applications, or to route requests
  through Free, Pro, or Max plan credentials on behalf of their users. Moreover, developers may not
  collect, store, or intermediate Claude.ai credentials or session tokens».
- Там само: це «Nor does it prevent an end user from signing in to the unmodified Claude Code binary
  with their own Claude subscription», зокрема коли продукт запускає Claude Code.
- Claude Code у своєму продукті: потрібні Commercial Terms; бінарник не змінювати й не вимикати
  способів входу; «Customers may not pay for, resell, or intermediate Claude usage on their end
  users' behalf. Each end user must authenticate with their own Anthropic API key, Claude
  subscription plan credentials, or 3P inference provider credential».
- «Advertised usage limits for Pro and Max plans assume ordinary, individual usage of Claude Code and
  the Agent SDK».
- Назва: можна писати текстом, що продукт запускає Claude Code; не можна використовувати назви чи
  логотипи Claude Code / Anthropic у своїй назві, логотипі чи так, ніби Anthropic партнер.
- Вторинні джерела (2026): Anthropic блокує сторонні клієнти на підписці з 2026-01-09, документацію
  оновили 2026-02-19. Блог betterclaw.io пише про скасування заборони 2026-05-13 — неперевірено.
  Офіційна сторінка станом на 2026-10-06 заборону містить.

## Висновок, який Claude дав Богдану

**Продавати можна**, MPL-2.0 це дозволяє. Але продавати «як є» не можна, бо треба виконати чотири
умови:

1. **Назва й лого свої.** «Penpot» — зареєстрована марка Kaleidos, а MPL прав на марку не дає. Слово
   «penpot» у назві продукту, домені чи лого не використовувати. Текстом можна чесно писати «на
   основі Penpot (open source, MPL-2.0)» без натяку на партнерство. Лого Penpot в інтерфейсі краще
   замінити своїм. Точних правил Kaleidos нема, тому за потреби варто спитати їх.
2. **Змінені файли Penpot відкрити.** Два патчі (27 файлів фронтенда, 11 файлів рендера) і файли з
   MCP-плагіна лишаються під MPL. Вихідний код має бути доступний кожному, хто отримує продукт, і
   треба сказати, де його взяти. Найпростіше — публічний репо з патчами, LICENSE (MPL) і NOTICE
   «modified version of Penpot». Власний код (чат, інтерфейс, Animate, міст) можна лишити закритим.
   Це значно м'якше, ніж AGPL у рекордера.
3. **Claude.** API-ключ клієнта — можна. Свій ключ із оплатою в ціні продукту — звичайний продукт на
   API за Commercial Terms, але ключ тоді тільки на сервері, не в браузері. Підписка через міст —
   собі можна; у проданому продукті лише так, що кожен сам входить у свій незмінений Claude Code.
   Свою підписку клієнтам віддавати чи збирати їхні логіни не можна. Для продажу основним має бути
   API-ключ, а «підписку» варто підтвердити в Anthropic. «Claude» у назві продукту не використовувати.
4. **Повідомлення про ліцензії.** Потрібен файл THIRD-PARTY-NOTICES (MIT-пакети, Mediabunny під MPL),
   шапки ліцензій Penpot не прибирати.

Що можна продавати: хостинг для команд (SaaS), пакет для студій на їхній сервер, встановлення й
підтримку (MPL 3.5 прямо дозволяє брати гроші за підтримку). Ризики продажу: глибока залежність від
DOM Penpot (кожне оновлення може зламати, а платним клієнтам це треба лагодити); офіційний MCP Penpot
уже дає «Claude малює в Penpot», тож унікальне — інтерфейс, Animate, змінні як у Figma. Ціна
оригіналу: безкоштовно до 8 людей, $7 за користувача. Перед запуском — юрист (марка, договір із
клієнтами).
