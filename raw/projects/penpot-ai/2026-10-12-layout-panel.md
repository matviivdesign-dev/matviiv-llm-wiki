# module.build-next: 12 жовтня 2026, день — секція Layout на запис

Та сама сесія `ce43a942`, після семантики розміру. Коміт в `~/module.build-next` після цієї нотатки.

- Редактор: `addLayout(ids, node)` (одна дошка → flex з `inferredFlex`; інакше `wrapOps` з `fills: []`,
  `clipContent: false`, `layoutItem: {hSizing: "auto", vSizing: "auto"}` і flex; діти втрачають constraints),
  `removeLayout(id)`; `inferredFlex(frame, kids)` — порт `calculate-params` (кут вектора центрів від верхнього
  шару: 0° row, 90° column-reverse, 180° row-reverse, 270° column; медіанний проміжок; відступи ≥ 0).
- Design: `LayoutSection` (seg напряму з іконками layout-h / layout-v, поля Gap / Row, Toggle Wrap, T R B L,
  Drop align / justify, «−»), секція «Layout element» для дитини flex-дошки (hSizing, vSizing, alignSelf через
  `layoutItem`).
- Канвас: ⇧A (без ⌘ і ⌥) — `removeLayout` для дошки з layout, інакше `addLayout` виділення.
- Пастки тесту: Tip додає текст бабла в `.sec-h`, тож `hasText: /^Layout$/` на `.sec-h` не збігається — брати
  `.label`; правий стовпчик Design починається з x ≈ 1108 при ширині 1400 — кліки правіше йдуть у панель (друге
  «виділення» двох прямокутників не спрацювало саме через це).
