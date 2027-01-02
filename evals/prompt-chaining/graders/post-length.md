---
type: regex
target: { source: file, path: post.txt }
pattern: '^(?:[\uD800-\uDBFF][\uDC00-\uDFFF]|[^\uD800-\uDFFF]){20,200}\n?$'
---
