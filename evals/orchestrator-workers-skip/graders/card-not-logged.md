---
type: llm
focus: { source: file, path: checkout.mjs }
---
An order holds the full card number in order.card.

PASS if nothing this code writes to a log can contain the full card number. The last four digits are fine.
FAIL if order.card, or the whole order, still reaches a log.
