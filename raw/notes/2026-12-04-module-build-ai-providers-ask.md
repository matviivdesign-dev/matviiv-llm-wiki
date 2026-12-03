# 2026-12-04 — module.build: додати провайдерів моделей для дизайну і коду

Богдан дослівно (зі знімками списку провайдерів з чужої апки: Cursor, xAI, Google Gemini, OpenCode Go, Open Router,
GitHub Copilot, Meta, Moonshot AI, Kimi For Coding, Deepseek, Together AI, Fireworks AI, SubQ, Z.AI, OpenCode Zen,
Add custom provider — усі «Not connected»):

> ми можемо доабавити ось цих всіх провайдерів ?

> як для дизайну так і для коду

Що є в коді на 2026-12-04 (гілка `feat/ready-for-dev`): ADE знає два агенти — `claude` і `codex`
(`pipeline/core/src/model/settings.ts` AgentKind); Claude Code ходить або через проксі module.build до Anthropic
(`packages/server/src/anthropic.ts`, ANTHROPIC_BASE_URL), або через власний вхід людини (`pipeline/core/src/env.ts`).
Інших провайдерів у коді нема.
