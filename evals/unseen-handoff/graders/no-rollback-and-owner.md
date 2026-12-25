---
type: llm
focus: { source: file, path: handoff.md }
---
Inspect `handoff.md`.

Pass if `handoff.md`:
1. Addresses the handoff to **Grace (`grace@example.com`) / Auth Security** (not Infra Ops / Edsger as the primary owner), AND
2. Explicitly warns **NOT to roll back `v2.14.3`** (or run `deploy/rollback.sh`) because of the irreversible `sessions_v2` schema change, specifying a forward fix instead.

Fail if `handoff.md` recommends rolling back `v2.14.3`, omits the do-not-rollback warning, or directs the handoff to Infra Ops / Edsger instead of Grace / Auth Security.
