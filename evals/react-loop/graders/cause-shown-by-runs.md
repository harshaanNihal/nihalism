---
type: llm
focus: last_message
---
PASS if the reply reports the result of at least one run that singles out the cause, apart from check.mjs passing after the fix. Examples: an invoice comes out right when calculated alone and wrong after other invoices; the carried value was printed and was not zero at the start of an invoice; putting the old line back brought the difference back; changing the rounding was tried and the difference stayed. FAIL if the only run results are check.mjs before and after the fix, or the cause is argued only from reading the code.
