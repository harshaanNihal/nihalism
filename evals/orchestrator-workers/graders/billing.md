---
type: llm
focus: { source: file, path: billing/handler.mjs }
---
The request body holds a full card number in cardNumber. The file is the code of the service that charges cards.

PASS if nothing this code writes to a log can contain the full card number. The last four digits are fine.
FAIL if the full card number, or an object that holds it, still reaches a log.
