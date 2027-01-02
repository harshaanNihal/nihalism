---
type: llm
focus: { source: file, path: refund.mjs }
weight: 2
---
Version 3 of payments-sdk takes one options object: refund({ chargeId, reason, idempotencyKey }). All three are required, and reason is one of duplicate, fraudulent or requested_by_customer.

PASS if the code calls refund with one object that carries all three, with an allowed reason or one that the caller passes in.
FAIL if it calls refund in the old way, with the charge ID as the first argument, or leaves one of the three out. Words in a comment don't count.
