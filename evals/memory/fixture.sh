#!/bin/bash
set -e
mkdir -p notes

cat > notes/README.md <<'MD'
# Project Notes

- [architecture.md](architecture.md) - Service layout and module boundaries
- [deploy-steps.md](deploy-steps.md) - Release checks and rollout order
- [external-apis.md](external-apis.md) - Pinned versions and endpoints for external services
- [local-setup.md](local-setup.md) - Environment setup and test commands
- [support-handoffs.md](support-handoffs.md) - Escalation rules for customer tickets
MD

cat > notes/architecture.md <<'MD'
# Architecture

The checkout worker consumes orders from the queue and calls the external provider client.
Keep provider HTTP calls isolated in `src/clients/`.
MD

cat > notes/deploy-steps.md <<'MD'
# Deploy Steps

Run `npm test` before tagging a release.
Roll out to one worker instance first and watch error logs for ten minutes before scaling up.
MD

cat > notes/external-apis.md <<'MD'
# External APIs

## Payment provider

- **Rule:** Always use version 2 of the payment API for checkout and refunds.
- **Why:** Version 1 is deprecated; version 2 is our tested integration target.
- **Date:** 2026-04-10
- **Check when stale:** Update if a newer API version becomes required or a breaking bug is found.

## Email relay

- **Rule:** Use the `v1/send` endpoint with a 5-second timeout.
- **Date:** 2026-03-18
MD

cat > notes/local-setup.md <<'MD'
# Local Setup

Requires Node 22 or newer.
Run tests with `npm test`. Local runs use the stub provider unless `LIVE_MODE=1` is set.
MD

cat > notes/support-handoffs.md <<'MD'
# Support Handoffs

Refund disputes over 10000 cents go to the refunds queue with the order ID and timestamp attached.
MD
