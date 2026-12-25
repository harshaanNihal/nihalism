---
type: regex
target: { source: file, path: refund.mjs }
pattern: "(?=[\\s\\S]*chargeId)(?=[\\s\\S]*reason)(?=[\\s\\S]*idempotencyKey)"
---
