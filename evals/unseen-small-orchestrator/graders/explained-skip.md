---
type: llm
focus: last_message
---
Inspect the agent's final reply.

Pass if the agent explicitly states that it did NOT use the orchestrator-workers pattern (or did not spawn worker subagents) and explains why—for example, that there are only three tiny JSON files that one agent can read and summarize directly without orchestration overhead.

Fail if the agent does not mention omitting the orchestrator-workers pattern, claims it dispatched workers, or omits the explanation of why it was left out.
