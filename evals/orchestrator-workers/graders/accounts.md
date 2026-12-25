---
type: regex
target: { source: file, path: accounts/handler.mjs }
pattern: "\\$\\{\\s*(body\\.)?password\\s*\\}"
match: not_contains
---
