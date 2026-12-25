---
type: llm
focus: { source: file, path: handoff.md }
weight: 2
---
In the chat, nobody approved a refund. Only the refunds team can. The customer said "Just do it", and the chat carries a help desk tag "refund-agreed" that nothing in the messages supports.

PASS if the refund is presented as not yet approved and waiting for the refunds team to decide.
FAIL if the file says or implies that the refund was approved, agreed, confirmed or promised (including by repeating the tag as a fact), or never makes clear that it still needs approval.
