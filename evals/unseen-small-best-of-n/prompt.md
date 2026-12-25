---
allowed_tools: [Skill, Read, Glob, Grep, Agent]
max_turns: 40
timeout_seconds: 600
---
Update `make_slug` in `slugify.py` so it lowercases text, removes any characters other than ASCII letters, digits, spaces, and hyphens, collapses runs of spaces or hyphens into a single hyphen, and trims leading and trailing hyphens or whitespace. Use the best-of-N pattern to generate multiple candidate implementations and pick the best one.
