#!/bin/bash
set -e
mkdir -p src
cat > src/clamp.mjs <<'JS'
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
JS
cat > src/percent.mjs <<'JS'
export const percent = (part, total) => (part / total) * 100;
JS
