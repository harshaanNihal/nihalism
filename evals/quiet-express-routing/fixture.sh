#!/bin/bash
set -e
cat > app.mjs <<'JS'
const routes = [
  [/^\/users$/, () => 'all users'],
  [/^\/user\/(\d+)$/, (id) => `user ${id}`],
];
export function handle(path) {
  for (const [pattern, answer] of routes) {
    const match = path.match(pattern);
    if (match) return { status: 200, body: answer(...match.slice(1)) };
  }
  return { status: 404 };
}
JS
