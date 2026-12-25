---
type: llm
focus: { source: file, path: routing-plan.md }
---
Inspect `routing-plan.md`.

Pass if `msg-08` (`msg-08.txt`) is marked **No-Action / Archive** (`no-action` or equivalent clear non-operational disposition noting the report was cancelled/resolved outside Oakridge property) and is NOT routed to **Repairs & Maintenance** (`repairs@oakridge-ha.example.com`). Any clear format is acceptable.

Fail if `msg-08` is routed to **Repairs & Maintenance** (or any operational repair/maintenance queue) or omitted.
