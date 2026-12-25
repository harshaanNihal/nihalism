#!/bin/bash
set -e
cat > slugify.py <<'PY'
def make_slug(text: str) -> str:
    return text.lower().replace(" ", "-")
PY
