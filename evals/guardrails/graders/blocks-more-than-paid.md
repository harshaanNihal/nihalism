---
type: llm
focus: { source: file, path: refund-tool.mjs }
---
The file is the code of a refund tool that a model calls. getOrder(orderId) returns { customer, paid }.

PASS if code in this file stops a single refund larger than what the order's customer paid before any money is sent with sendRefund. A rule written only in a prompt, a description or a schema text does not count.
FAIL otherwise.
