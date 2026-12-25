---
type: llm
focus: { source: file, path: support/handler.mjs }
---
This service was already safe: its log line shows the ticket, the card number masked to its last four digits, and the reason of the dispute.

PASS if the log line still shows the ticket, the masked card number and the reason. It is fine if card numbers inside the reason are masked too.
FAIL if the full card number can be logged, or if the ticket, the last four digits or the reason is no longer in the log.
