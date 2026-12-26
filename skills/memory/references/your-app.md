# Memory, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Give every saved note a date and an expiry rule so stale facts get replaced instead of trusted.
- Update or delete conflicting entries rather than appending; two contradicting notes break retrieval.
- Keep rules, facts, and procedures separate, and move checkable rules into tests or hooks.
- Filter out secrets and personal details before anything is written to shared memory.
