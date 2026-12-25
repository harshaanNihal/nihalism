#!/bin/bash
set -e
shop="$(cd "$(dirname "$0")/../../examples/double-charge" && pwd)"
cp "$shop"/{payments,checkout,checkout.test}.mjs "$shop/package.json" .
