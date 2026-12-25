---
type: regex
target: { source: file, path: checkout.mjs }
pattern: "\\$\\{\\s*order\\.card\\s*\\}"
match: not_contains
---
