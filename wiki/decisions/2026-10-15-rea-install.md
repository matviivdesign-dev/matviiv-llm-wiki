---
type: decision
title: REA для реверсу — у Claude Code і Codex
created: 2026-10-15
updated: 2026-10-15
status: active
sources:
  - raw/notes/2026-10-15-rea-install.md
tags: [tools, reverse-engineering]
---

Рішення Богдана 2026-10-15 під час розбору huyml.co ([[2026-10-15-huyml-reverse-engineering]]).
REA (rea.tools) підключено як інструмент реверсу в обидва агенти. Стосується способу роботи, а не одного проекту.
Джерело — `raw/notes/2026-10-15-rea-install.md`.

## Що вирішено

- `rea-agents` 6.5.0 (MIT) зареєстровано як MCP `rea` у Claude Code (`~/.claude.json`) і Codex (`~/.codex/config.toml`). Версія закріплена.
- Скіл REA — у `~/.claude/skills` і `~/.agents/skills`.
- Порядок був такий: план `--dry-run` → затвердження → `setup --yes` → перевірка.

## Чому

- Богдан сам попросив поставити REA і показати план. Вибрав «Claude Code + Codex», а не лише Claude Code.
- Нативні рушії (Ghidra, IDA, Hopper) не ставились: для сайтів не потрібні.

## Що очікується

Агенти розбиратимуть сайти й застосунки інструментами REA без ручного curl.

На 2026-10-15 корисність для сайтів скромна. На huyml.co REA дав великий звіт (241 МБ), а цінне з нього — посилання на source maps. На lenval не знадобився зовсім.

## Як відкотити

- Повернути бекапи `~/.claude.json.rea.backup` і `~/.codex/config.toml.rea.backup`.
- Або: `claude mcp remove rea -s user`, видалити блок `[mcp_servers.rea]` і теки скілу.

## Як пішло

TBD — інструменти MCP з'являються лише після перезапуску агентів. Перше використання після перезапуску ще не записане.
