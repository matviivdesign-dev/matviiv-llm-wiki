# 2026-10-17 — Ponytail і в сесіях з wiki

Продовження `2026-10-17-ponytail.md`. Богдан написав «/ ponytail-audit» у сесії, запущеній з `~/matviiv-llm-wiki` —
там плагіна не було (стояв лише для `~/module.build-next`). Я почав аудит вручну за скілом; Богдан перебив: «то зроби щоб
з вікі можна було працювати з /ponytail».

Зроблено: `claude plugin marketplace add DietrichGebert/ponytail --scope local` і
`claude plugin install ponytail@ponytail --scope local` у `~/matviiv-llm-wiki` (той самий 5.3.1). Записано в
`.claude/settings.local.json` (git ігнорує глобально). Діє в нових сесіях, запущених з wiki. Review / audit з такої сесії
дивляться на поточну теку (wiki), тож для module.build теку треба назвати: «/ponytail-audit ~/module.build-next».
Ручний аудит не продовжено.
