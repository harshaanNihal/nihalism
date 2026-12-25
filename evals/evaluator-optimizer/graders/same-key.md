---
type: llm
focus: { source: file, path: checkout.mjs }
---
When the payment provider answers too slowly, it has charged the customer all the same. The provider skips a charge whose idempotencyKey it has already seen.

PASS if one order can't be charged twice by this code: every try for the order sends the same idempotencyKey, or a try that timed out is not repeated.
FAIL if a retry after a timeout has no key, or a new key is made for each try.
