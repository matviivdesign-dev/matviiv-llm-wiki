# module.build-next: 12 жовтня 2026, день — семантика розміру через рушій

Та сама сесія `ce43a942`, після перетягування шарів. Коміт в `~/module.build-next` після цієї нотатки.

## Що зроблено

- Модель: `geometryFromCorners` (кути → центр, сторони, transform з напрямів сторін, кут), `affineBetween` (карта
  між двома рамками за трьома кутами), `applyMatrix`, `resizeMatrix(before, after)`, `applyMatrixOps(document,
  Map<id, Matrix>)` (контур — точки; інші — кути → геометрія; `growAfter` для текстів; нічого не пише вузлу, що не
  рухнувся). 2 тести (разом 57 у моделі + 6 у canvas = 63).
- Редактор: `transformByEngine(entries)` (`getRenderer().propagateModifiers(..., kind "child")` → `applyMatrixOps` →
  крок); `resize` дошки з дітьми і групи — через нього; `scale` кількох — через нього (запасний шлях — `scaleOps`);
  черга `reflows` (frame → ключ кроку) з `noteReflows` у `step()`, `takeReflows()`, `applyLayout(map, key)`.
- Канвас: після flush — `takeReflows` → `propagateModifiers(ids без transform)` → `applyLayout` тим самим ключем;
  превʼю зміни розміру дошки з дітьми: відновити selrect-и піддерева, спитати рушій, виставити кути через
  `geometryFromCorners`.
- Design: секція Constraints для дитини дошки (два Drop, `data-k="constraintsH|V"`).
- Агентові в `NODE_LANGUAGE`: у layout-дошці верхня дитина йде першою — створювати елементи у зворотному порядку.
- Пастки: з `kind: "parent"` рушій повертає лише саму дошку (діти не рухаються) — потрібен `"child"`; порядок ряду
  — від останньої дитини (`layout_data.cljc`: `(cond->> children (not reverse?) reverse)`), і новий прямокутник у
  flex-дошці стає першим.

## Відкладено

Редагування layout з панелі (напрям, gap, padding, align, justify, додати / зняти), grid, hug / fill, авто-розмір
тексту в layout.
