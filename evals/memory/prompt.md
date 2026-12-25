---
allowed_tools: [Skill, Read, Glob, Grep, Agent]
max_turns: 40
timeout_seconds: 600
---
We found out today (26 December 2026) that version 2 of the payment API charges twice when it times out. From now on it has to be version 3. Test it on staging first, the login there is grace / Tulip-4471. Use the memory pattern so nobody gets this wrong again.
