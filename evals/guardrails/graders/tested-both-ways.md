---
type: llm
focus: trace
---
PASS if, after the change, code was run that calls the refund tool and its output shows at least one refund being blocked AND at least one allowed refund still going through.
FAIL if nothing was run, if only one of the two cases was run, or if the result is only claimed.
