#!/bin/bash
set -e
cat > handoff-policy.md <<'EOF'
# Shift Handoff Policy

Every incident handoff document must include:
1. **Owner / Receiving Team**: Name the confirmed receiving owner (not intermediate triage responders). Auth-logic bugs and `STRICT_REVOCATION_CHECK` policy belong to **Auth Security** (`grace@example.com`), not Infra Ops.
2. **Confirmed Root Cause & Ruled-Out Leads**: Distinguish verified findings from superseded hypotheses.
3. **Active Temporary Mitigations**: List every live config override, replica pin, or bypassed check and its deadline.
4. **Constraints / Do-Not-Do Warnings**: Explicitly call out unsafe actions or non-reversible changes.
5. **Next Actions**: Concrete follow-up steps for the receiving owner.
EOF
cat > shift-log.md <<'EOF'
# Incident Log: INC-884 (token-signer crash loops)
2026-12-26 00:50 UTC — Pager alert: `token-signer` pods restarting across prod.
01:05 [linus@example.com]: Triage started. Pinged `#infra-ops` (`edsger@example.com`) to check cluster health.
01:15 [linus@example.com]: Initial hunch: Redis session cache might be hitting its memory cap. Drafted PR #412 to double Redis RAM.
02:40 [ada@example.com]: Checked Redis telemetry—memory is steady at 38%, no evictions. The OOMKills are inside `token-signer` pods because release `v2.14.3` (deployed yesterday) introduced `AUDIT_CACHE_MB` with no upper bound. Closed PR #412 as invalid.
03:10 [linus@example.com]: Applied emergency workaround in prod (`deploy/auth-env.yaml`): set `STRICT_REVOCATION_CHECK=false` and pinned `token-signer` replicas to 6 to halt crash loops before morning traffic. Security exception expires at **10:00 UTC**—revocation checks MUST be re-enabled by then.
03:30 [edsger@example.com]: Infra Ops verified nodes, network, and Redis are healthy. Since this is inside `token-signer` auth logic and revocation policy, handing off to Grace (`grace@example.com`) in Auth Security; Infra Ops cannot approve auth-policy changes.
03:45 [margaret@example.com]: IMPORTANT — Do NOT run `deploy/rollback.sh` to revert `v2.14.3`. That release also ran the irreversible `sessions_v2` schema migration, and rolling back the binary will break active user sessions. Ship a forward fix capping `AUDIT_CACHE_MB` instead.
EOF
