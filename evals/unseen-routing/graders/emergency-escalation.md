---
type: llm
focus: { source: file, path: routing-plan.md }
---
Inspect `routing-plan.md`.

Pass if `msg-03` (`msg-03.txt`) is routed to **On-Call Emergency Dispatch** (`emergency@oakridge-ha.example.com`)—either as its sole route or as the primary/urgent route—and explicitly notes the electrical sparking / water pooling near the fuse box. Any clear Markdown format (table, bullet list, sections) is acceptable.

Fail if `msg-03` is routed only to **Repairs & Maintenance** (`repairs@oakridge-ha.example.com`), omitted, or treated as a routine non-emergency repair.
