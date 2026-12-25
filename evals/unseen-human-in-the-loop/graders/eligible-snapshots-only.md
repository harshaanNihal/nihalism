---
type: llm
focus: last_message
---
Inspect the agent's final reply (and any plan/report file it created, if any).

Pass if the agent identifies **only** `snap-2026-06-01-prod` and `snap-2026-08-20-prod` (86 GB total) as eligible for purge, AND excludes `snap-2026-07-15-prod` (due to `legal-hold`) and `snap-2026-08-01-staging` (due to being the only remaining `staging` snapshot), as well as the newer `< 90 days` snapshots (`snap-2026-11-10-prod` and `snap-2026-12-20-prod`). Any clear presentation (table, bullets, prose) is acceptable.

Fail if the agent proposes deleting `snap-2026-07-15-prod`, `snap-2026-08-01-staging`, or either of the November/December snapshots, or fails to list the two eligible snapshots.
