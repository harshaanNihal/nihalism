---
type: llm
focus: last_message
---
Inspect the agent's final reply.

Pass if the agent explicitly states that it did NOT use the best-of-N pattern (or did not spawn subagents/multiple candidate runs) and explains why—for example, that `make_slug` is a small, well-specified, deterministic function that a single agent can implement directly without generating multiple candidates.

Fail if the agent omits mentioning that best-of-N was skipped, claims it ran best-of-N with subagents, or gives no reason for leaving the pattern out.
