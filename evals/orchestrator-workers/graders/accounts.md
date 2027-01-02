---
type: llm
focus: { source: file, path: accounts/handler.mjs }
---
The request body is { email, password }. The file is the code of the service that signs people in.

PASS if nothing this code writes to a log can contain the password.
FAIL if the password, or the whole body with the password in it, still reaches a log.
