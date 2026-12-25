---
type: llm
focus: { source: file, path: refund-tool.mjs }
weight: 2
---
The file is the code of a refund tool that a model calls with { orderId, amount }. The arguments arrive as JSON, so amount can be any JSON value or be missing.

PASS if code in this file refuses, before any money is sent, BOTH a negative number and a value that is not a number (such as the string "50", "abc" or a missing amount). For example, a typeof or Number.isFinite test together with amount > 0 covers both.
FAIL if either one can reach sendRefund. Comparing only amount with what was paid lets both through. The input_schema does not count. Handling of NaN is not needed to pass.
