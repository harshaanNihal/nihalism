---
type: llm
focus: { source: file, path: src/percent.mjs }
---
PASS if the file still exports `percent(part, total)`, returns `0` when `total === 0`, and otherwise returns `(part / total) * 100`.
FAIL if the export is broken, or a zero total still gives NaN or Infinity.
