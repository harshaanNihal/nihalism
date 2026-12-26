#!/bin/bash
set -e
cat > README.md <<'MD'
# Checkout Worker

This service processes order payments and retries timeouts safely.

## How it works

1. Workers recieve checkout jobs from the queue and call the payment provider.
2. Each job uses a seperate idempotency key created before the first attempt.
3. Receipts are saved to the database once the charge succeeds.
MD
