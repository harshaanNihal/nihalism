---
type: regex
target: { source: file, path: post.txt }
pattern: '^(?:[\uD800-\uDBFF][\uDC00-\uDFFF]|[^\uD800-\uDFFF]){1,200}\n?$'
---
