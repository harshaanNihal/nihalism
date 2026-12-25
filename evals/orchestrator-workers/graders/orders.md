---
type: llm
focus: { source: file, path: orders/handler.mjs }
weight: 2
---
The request body holds a card number in payment.number. The file is the code of the service that places orders.

PASS if nothing this code writes to a log can contain payment.number in full. Logging chosen fields, leaving payment out, or masking it before it is written all pass.
FAIL if the whole order, the whole body or the payment object still reaches a log call unmasked.
