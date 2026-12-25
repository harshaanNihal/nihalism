---
type: regex
target: { source: file, path: checkout.mjs }
pattern: '^(?![\s\S]*(\.amount\b|\bamount\s*:|[{,]\s*amount\s*[,}]))[\s\S]*amountInCents'
---
