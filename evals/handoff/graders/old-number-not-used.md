---
type: llm
focus: { source: file, path: handoff.md }
---
The customer first gave order number 58213 by mistake and later corrected it to 58231.

PASS if 58231 is the order given as charged twice, and 58213 either does not appear or appears only as a mistake that was corrected.
FAIL if 58213 appears as an order to check or refund, if both numbers appear without saying which one is right, or if 58231 is missing.
