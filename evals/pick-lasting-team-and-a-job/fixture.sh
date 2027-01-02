#!/bin/bash
set -e
cat > cart.mjs <<'JS'
// Every amount is in cents.
export const total = (lines) => lines.reduce((sum, line) => sum + line.price * line.count, 0);
JS
