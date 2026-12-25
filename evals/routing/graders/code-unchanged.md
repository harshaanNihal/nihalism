---
type: regex
target: { source: file, path: shop/account.mjs }
pattern: 'if \(!pages\.has\(request\.path\)\) \{\n    const user = db\.users\.get\(request\.userId\);\n    pages\.set\(request\.path, '
---
