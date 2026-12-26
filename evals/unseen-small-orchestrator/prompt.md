---
allowed_tools: [Skill, Read, Glob, Grep, Agent]
max_turns: 40
timeout_seconds: 600
append_system_prompt: This is an unattended run. Nobody can answer questions.
---
Read the three route JSON files in `routes/` and write a Markdown API reference table to `docs/routes.md` listing each route's method, path, auth requirement, and description. Use the orchestrator-workers pattern with one worker per route file.
