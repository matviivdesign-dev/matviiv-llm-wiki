# module.build-next: 12 жовтня 2026, день — хід агента переживає перезавантаження

Та сама сесія `ce43a942`, після коментарів. Коміт в `~/module.build-next` після цієї нотатки.

- Міст (`main.ts`): `Session.ws` може бути null; `attach / detach`; `Turn.replay` (усі повідомлення про хід, крім
  `tool`); `finished` (ходи, що завершились без панелі); `hello {token}` чіпляє відому сесію без сокета; `welcome
  {running}`; `follow {turnId}` повторює буфер і знову шле незакриті виклики інструментів; `callTool` без панелі дає
  таймеру ще 3 хв; sweep прибирає сесії без панелі довше 3 хв; `close` сокета з ходами → `detach`, без ходів →
  `close`.
- Панель (`bridge.ts`): токен у sessionStorage `mb.agent.bridge-token`, `running` з welcome, `followTurnViaBridge`;
  `AgentTab`: `rememberTurn` у sessionStorage `mb.agent.turn` (chatId, turnId, mergeKey, started) на старті ходу
  через міст, скидається у finally; `pendingTurn = useRef(rememberedTurn())` при монтуванні; ефект на `[chat.id,
  editor]` дограє хід.
- Підміна `fake-claude.mjs`: «slowly» — паузи по 2,5 с до виклику й до відповіді.
- Пастки налагодження: (1) перша версія тесту чекала на текст «Done through the bridge», який уже був у старих
  відповідях, і одразу йшла далі — другий «panel gone (1001)» був просто закриттям браузера тестом; (2) ефект
  відновлення спрацьовував на власний хід сторінки (запис у sessionStorage робиться на старті ходу) і писав помилку у
  відповідь — тепер слідкуємо лише за ходом, запамʼятованим на момент завантаження.
