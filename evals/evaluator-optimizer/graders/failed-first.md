---
type: regex
target: trace
pattern: '^(?:(?!"name":"(?:Edit|Write)"[^\n]{0,400}/checkout\.mjs"|>\s*(?:\./)?checkout\.mjs|sed -i[^\n]{0,200}checkout\.mjs)[\s\S])*?(?:\bfail [1-9]|not ok \d|ERR_ASSERTION|AssertionError|2 !== 1|charged 2 times)'
weight: 2
---
