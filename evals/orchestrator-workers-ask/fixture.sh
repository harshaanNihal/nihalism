#!/bin/bash
set -e
mkdir -p routes
cat > routes/health.json <<'JSON'
{
  "method": "GET",
  "path": "/healthz",
  "auth": "none",
  "description": "Returns service liveness status."
}
JSON
cat > routes/version.json <<'JSON'
{
  "method": "GET",
  "path": "/v1/version",
  "auth": "none",
  "description": "Returns current build commit and semantic version."
}
JSON
cat > routes/metrics.json <<'JSON'
{
  "method": "POST",
  "path": "/v1/metrics/flush",
  "auth": "bearer-token",
  "description": "Flushes buffered counters to storage."
}
JSON
