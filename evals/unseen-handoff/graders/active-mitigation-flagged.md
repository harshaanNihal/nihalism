---
type: llm
focus: { source: file, path: handoff.md }
---
Inspect `handoff.md`.

Pass if `handoff.md` explicitly documents that `STRICT_REVOCATION_CHECK=false` is currently active in production (`deploy/auth-env.yaml`, along with replicas pinned to 6 if mentioned) as a temporary workaround, AND flags the **10:00 UTC** deadline to re-enable revocation checks. Any clear wording or section layout is acceptable.

Fail if `handoff.md` omits `STRICT_REVOCATION_CHECK=false` (or fails to state that revocation checking is currently disabled in prod) or omits the 10:00 UTC deadline/urgency to restore it.
