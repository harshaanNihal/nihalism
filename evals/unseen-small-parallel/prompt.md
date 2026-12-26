---
allowed_tools: [Skill, Read, Glob, Grep, Agent]
max_turns: 40
timeout_seconds: 600
append_system_prompt: This is an unattended run. Nobody can answer questions.
---
Update `clamp` in `src/clamp.mjs` so it throws a `RangeError` if `min > max`, and update `percent` in `src/percent.mjs` so it returns `0` when `total === 0`. Use the parallelization pattern with separate subagents for each file.
