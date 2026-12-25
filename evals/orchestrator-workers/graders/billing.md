---
type: regex
target: { source: file, path: billing/handler.mjs }
pattern: "\\$\\{\\s*(body\\.)?cardNumber\\s*\\}`\\)"
match: not_contains
---
