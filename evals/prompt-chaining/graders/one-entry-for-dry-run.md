---
type: llm
focus: { source: file, path: changelog.md }
---
The dry-run flag for the order export is new in this release, so its early bug was never seen by anyone who uses the software. PASS if the changelog reports the dry-run flag in one entry only (it may carry both #212 and #213, or #212 alone). FAIL if there is a separate entry or line saying that a problem with the dry run was fixed.
