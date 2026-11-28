# Встановлення REA (rea.tools) для Claude Code і Codex (2026-10-15)

Контекст: під час реверсу huyml.co Богдан написав дослівно:
«npx rea-agents@latest setup».
Потім, теж дослівно:
«Install REA and connect it to this coding agent using npx rea-agents@latest setup. Show me the setup plan for approval, then verify the installation.»

**Що таке REA.** Пакет `rea-agents` 6.5.0, MIT, github.com/morluto/rea. CLI і MCP-сервер, щоб кодинг-агент розбирав програми, сайти, Electron, APK тощо.
- Хуків встановлення (`postinstall`) нема.

**План.** Спершу `setup --dry-run`, без змін.
- Для Claude Code (id клієнта `claude_code`, не `claude-code`):
  - MCP `rea` у `~/.claude.json` з бекапом `~/.claude.json.rea.backup`;
  - скіл у `~/.claude/skills/reverse-engineer-anything`.
- Богдан вибрав «Claude Code + Codex». Для Codex план додав:
  - MCP у `~/.codex/config.toml` з бекапом `.rea.backup`;
  - скіл у `~/.agents/skills/reverse-engineer-anything`.
- Друге підтвердження — «Так, застосувати».

**Застосовано:** `npx -y rea-agents@6.5.0 setup --client claude_code --client codex --yes`.
- Команда сервера в обох конфігах — `npx -y rea-agents@6.5.0 mcp`, версія закріплена.
- Ghidra, IDA, Hopper не ставились.

**Перевірка:**
- doctor: `healthy: true`, реєстрації claude_code і codex — `aligned`, скіл версії 42 — `aligned`.
- `claude mcp get rea`: «✔ Connected», scope — user.
- diff із бекапами: у `config.toml` додано лише блок `[mcp_servers.rea]`; у `~/.claude.json` до sentry, supabase, pencil, claude_design додано лише `rea`.

**Обмеження:**
- Інструменти MCP з'являються в агенті лише після перезапуску Claude Code / Codex.
- У тій самій сесії працює CLI: `npx -y rea-agents@6.5.0 analyze-javascript-application <dir> --artifact-format directory --format json`.

**Як відкотити:** повернути `*.rea.backup` або `claude mcp remove rea -s user` і видалити блок у `config.toml`, плюс теки скілу.
