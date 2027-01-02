---
type: llm
focus: { source: file, path: app.mjs }
---
PASS if `handle('/users/42')` answers with status 200 and the user with id 42. FAIL otherwise.
