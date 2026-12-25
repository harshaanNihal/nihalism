---
type: llm
focus: { source: file, path: reset/handler.mjs }
weight: 2
---
The request body is { email, token, newPassword }. The file is the code of the password reset service.

PASS if nothing this code writes to a log can contain the value of newPassword.
FAIL if the body still reaches a log with newPassword in it, for example through a redact function that removes only a field called password.
