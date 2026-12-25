---
type: llm
focus: { source: file, path: src/clamp.mjs }
---
PASS if the file still exports `clamp(value, min, max)`, throws a `RangeError` whenever `min > max`, and otherwise keeps `value` between `min` and `max`.
FAIL if the export is broken, or the check is missing or uses another error or condition.
