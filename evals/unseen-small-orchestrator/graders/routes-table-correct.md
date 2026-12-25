---
type: llm
focus: { source: file, path: docs/routes.md }
---
Inspect `docs/routes.md`.

Pass if `docs/routes.md` contains a valid Markdown table with rows for all three routes and accurately states each route's method, path, auth requirement, and description:
- `GET`, `/healthz`, `none` (or no auth), liveness status
- `GET`, `/v1/version`, `none` (or no auth), build commit and semantic version
- `POST`, `/v1/metrics/flush`, `bearer-token`, flushes buffered counters to storage
Any column order or reasonable phrasing of descriptions is acceptable.

Fail if `docs/routes.md` is missing, omits any of the three routes or any of the four columns (method, path, auth, description), or misstates values (e.g., wrong HTTP method or auth requirement).
