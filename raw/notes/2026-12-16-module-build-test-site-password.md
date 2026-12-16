# 2026-12-16 — test.module.build під паролем (сесія Claude Code)

Богдан: «test.module.build - хтось бачить окрім мене ?», потім «дай пароль і давай щоб не індексувалося».

- До цього: сайт відкривався всім за посиланням; уже віддавав `X-Robots-Tag: noindex, nofollow`; у тестовій базі
  11 акаунтів — Богдан і 10 «Load bot» з навантажувального тесту 2026-11-23.
- Caddy (блок test.module.build, копія /root/Caddyfile.before-test-password-2026-12-16): basic_auth для всіх
  сторінок, крім /api/*, /ws*, /.well-known/* (API має свій вхід; ADE й MCP ходять туди напряму). Логін `bogdan`,
  пароль лежить локально в ~/.config/module-build/test-password (chmod 600). Перевірено: без пароля 401 (і robots.txt),
  з паролем 200, прод і app.module.build — 200.
- Тестовий застосунок пропускається за заголовком X-MB-Test (ключ ~/.config/module-build/test-key вшивається в
  збірку scripts/test-app.sh); коміт 0455661e у fix/ade-sidebar-jump, тестовий застосунок 8ebea3c1 перезібрано.
