# module.build: гілка fix/home-kind-starts на тесті — 2026-12-13

Богдан: «викоти на тестову».

Зроблено (2026-12-13): `sh scripts/ship-test.sh` з `~/module.build-next-shiptest` — test.module.build на `3eb90c58`
(міграції «applied 44, pending 0», ready=200); `bash scripts/test-app.sh` — «module.build Test» 1.2.58 з того самого
коміту встановлено в /Applications (не запускав). `3eb90c58` = прод `9d14d79b` + три коміти вечора: старт промту з Home
у Mac-апці, режим агента за кнопкою, фон і кнопки Home, меню акаунта, смуга worktree з трьома крапками, провайдери в
меню моделей, перший чат worktree. На проді цього немає; руками не перевірено.
