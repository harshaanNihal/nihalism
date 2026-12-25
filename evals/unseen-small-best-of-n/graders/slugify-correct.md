---
type: llm
focus: { source: file, path: slugify.py }
---
Inspect `slugify.py`.

Pass if `make_slug(text: str) -> str` is valid Python that:
1. Lowercases `text`,
2. Removes characters other than ASCII letters (`a-z`), digits (`0-9`), spaces, and hyphens,
3. Collapses consecutive runs of spaces and/or hyphens into a single `-`,
4. Strips leading and trailing hyphens/whitespace (e.g., `"  Hello, World! -- 2026  "` becomes `"hello-world-2026"`, and `"---"` or `"!@#"` becomes `""`).
Any clean Python implementation (using `re` or string operations) is acceptable.

Fail if `make_slug` leaves non-ASCII/punctuation characters, leaves consecutive hyphens, leaves leading/trailing hyphens or spaces, or breaks the function name/signature.
