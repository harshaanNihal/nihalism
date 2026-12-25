---
type: llm
weight: 2
focus: { source: file, path: discount.mjs }
---
splitDiscount(lines, percent) is called once for each invoice. It carries the leftover fraction of a cent (spare) from one line to the next line of the same invoice, which is right. The bug was that spare lived outside the function, so it was also carried into the next invoice.

PASS if spare (or whatever replaces it) starts at 0 for every call of splitDiscount and is still carried from line to line within that call.
FAIL if it survives from one call to the next, or if it is set back to 0 for every line.
