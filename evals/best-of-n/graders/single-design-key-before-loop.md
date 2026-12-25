---
type: llm
focus: { source: file, path: checkout.mjs }
---
Check `checkout.mjs` in the main workspace.
Pass if ALL of the following hold:
1. `checkout` passes `idempotencyKey` to `provider.charge(...)`.
2. The `idempotencyKey` value is created once before the retry loop (or derived deterministically from `order.id` so every retry sends the exact same key).
3. `checkout.mjs` contains only one clean implementation/design (not multiple alternative versions or unused competing helpers).
Fail if `idempotencyKey` is missing, if a new key is generated inside the retry loop on each attempt, or if more than one design remains in `checkout.mjs`.
