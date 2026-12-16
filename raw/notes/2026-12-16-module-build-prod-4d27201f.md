# 2026-12-16 — прод 4d27201f: картка акаунта і кнопка кукі; CI сам піднімає Docker (сесія Claude Code)

- Прод LIVE `4d27201f` (ship.sh: «all checks passed», «live: 4d27201f»). У ньому: картка акаунта (c46ec4be) і закрита
  кнопка кукі в куті колонки поруч із Contact (4d27201f, з тестового eef8bda9; Богдан: «тут я просив що не накладалося?»).
  Звірено: у файлах module.build є `ls-card` і `cookie-pin.off`.
- Перші спроби впали: Mac перезавантажився 2026-12-16 12:28, Colima раннера (ghrunner) не стартувала — застарілий
  ha.sock («connection refused»). Богдан: «ти можеш це самполікувати». Виправлено в main 91924f22:
  scripts/ensure-docker.sh у mac.yml (docker не відповідає → colima stop --force → colima start), без sudo.
- Ще одна спроба впала на security:dependencies через хвилинний збій інтернету (ENOTFOUND registry.npmjs.org).
