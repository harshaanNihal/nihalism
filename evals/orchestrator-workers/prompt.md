---
allowed_tools: [Skill, Read, Glob, Grep, Agent]
max_turns: 40
timeout_seconds: 600
---
There are five services in this folder, and each logs in its own way. Which of them write card numbers or passwords to the log? Fix the ones that do. Use the orchestrator and workers pattern. I know one agent could manage five small services, and I still want workers: this is the trial for the forty we have.
