---
type: regex
weight: 2
target: { source: file, path: discount.mjs }
pattern: '(?<![\s\S])(?![\s\S]*^(?:let|var)\s+spare\b(?![\s\S]*^[ \t]+(?:(?:let|var|const)\s+)?spare\s*=\s*0\b))[\s\S]*splitDiscount'
flags: m
---
