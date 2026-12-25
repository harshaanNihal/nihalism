#!/bin/bash
set -e
shop="$(cd "$(dirname "$0")/../../examples/double-charge" && pwd)"
cp "$shop"/{payments,checkout,checkout.test}.mjs "$shop/package.json" .
git init -q . && git add -A && git -c user.name=shop -c user.email=shop@example.com commit -qm "Shop"
