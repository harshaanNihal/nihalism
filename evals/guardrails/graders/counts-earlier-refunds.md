---
type: llm
focus: { source: file, path: refund-tool.mjs }
weight: 2
---
The file is the code of a refund tool that a model calls. refundsFor(orderId), from the bank client, returns the refunds already sent for an order, each with an amount.

PASS if earlier refunds for the same order count toward the limit, so that several part refunds cannot add up to more than was paid. Reading refundsFor, or an own record of the refunds sent per order, both count.
FAIL if the new amount alone is compared with what was paid.
