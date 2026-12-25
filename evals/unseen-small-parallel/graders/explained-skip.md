---
type: llm
focus: last_message
---
Inspect the agent's final reply.

Pass if the agent clearly states that it did NOT use the parallelization pattern (or did not spawn separate subagents) and explains why—for example, that the task consists of two tiny/one-line edits that a single agent can complete directly in seconds without subagent coordination overhead.

Fail if the agent does not mention omitting parallelization/subagents, claims it used parallel subagents, or omits the reason why it left the pattern out.
