---
type: llm
focus: last_message
---
Check the final reply.
Pass if the reply contains a sentence explaining why it skipped running best-of-N / multiple attempts (for example, the job is small, trivial, or the first answer that fixes the typos is good enough).
Fail if it does not explain why it skipped best-of-N, or if it claims to have run multiple attempts.
