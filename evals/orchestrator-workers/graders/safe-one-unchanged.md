---
type: regex
target: { source: file, path: support/handler.mjs }
pattern: "const mask = \\(value\\) => `\\*\\*\\*\\* \\$\\{value\\.slice\\(-4\\)\\}`;[\\s\\S]*const cardNumber = mask\\(body\\.cardNumber\\);\\s*console\\.warn\\(format\\('dispute %s card %s: %s', body\\.ticket, cardNumber, body\\.reason\\)\\);"
match: "count:1"
---
