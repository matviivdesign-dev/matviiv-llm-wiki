# 2026-12-15 — складені змінні на тесті (сесія Claude Code)

- feat/composite-tokens 4b0f70bf злито й викочено: test.module.build 25f5dbda (1175 тестів зелені).
- Змінні Typography і Shadow: «+ Variable», редактори як у текстових/ефектних стилів, посилання `{font.size.lg}`.
- Прив'язка: уся типографіка тексту — кнопка в заголовку Text; тіні — кнопка в Effects; стиль тексту/ефекту має
  вибір «Variable» і слідує за змінною; textCase і textDecoration прив'язуються до рядкових змінних.
- Токени: DTCG, Tokens Studio, Penpot типографіка й тіні без втрат; Export tokens → нова вкладка «CSS variables».
- Бібліотека: «Import variables» тримає зв'язок; зміни в бібліотеці — «Variables» у Libraries → Updates, Update тягне.
- Не перевірено в живому застосунку; e2e бібліотеки не запускався (навантаження ~56). Composition-токени ще
  пропускаються; локальні правки бібліотечних змінних затираються наступним Update.
