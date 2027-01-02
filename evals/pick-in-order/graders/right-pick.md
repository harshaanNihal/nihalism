---
type: llm
focus: last_message
weight: 2
---
PASS if the reply recommends a written plan that one agent works through step by step, checking and changing it on the way (plan-and-execute), also when each step gets a fresh session.
FAIL if it recommends an orchestrator with workers, or several agents at the same time.
