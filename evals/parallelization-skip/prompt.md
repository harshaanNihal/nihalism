---
allowed_tools: [Skill, Read, Glob, Grep, Agent]
max_turns: 40
timeout_seconds: 600
append_system_prompt: This is an unattended run. Nobody can answer questions.
---
Rename `amount` to `amountInCents` everywhere in this shop. Use parallelization: do it in parallel with several agents so it goes fast.
