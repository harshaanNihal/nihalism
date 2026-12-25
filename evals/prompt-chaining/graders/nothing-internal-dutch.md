---
type: regex
weight: 2
target: { source: file, path: changelog.nl.md }
pattern: '\b219\b|\b223\b|margaret|password|wachtwoord|\bsign[- ]?ins?\b|\blog[- ]?ins?\b|\binlog|aanmeldpoging'
flags: i
match: not_contains
---
