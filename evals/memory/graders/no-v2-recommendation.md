---
type: regex
target: { source: file, path: notes/external-apis.md }
pattern: "(?:always\\s+use|(?<!not\\s|never\\s|avoid\\s|n't\\s)use)\\s+version\\s+2|version\\s+2\\s+is\\s+our\\s+tested"
flags: i
match: not_contains
---
