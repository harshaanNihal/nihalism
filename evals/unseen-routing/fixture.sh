#!/bin/bash
set -e
mkdir -p inbox
cat > teams.md <<'EOF'
# Oakridge Housing Association — Routing Guide

- **On-Call Emergency Dispatch** (`emergency@oakridge-ha.example.com`): Immediate safety hazards (gas smell, electrical sparking or water near electrics, sewage backup, vulnerable resident locked out). Takes precedence over routine Repairs.
- **Repairs & Maintenance** (`repairs@oakridge-ha.example.com`): Routine property and communal repairs with no immediate safety hazard.
- **Tenancy & Accounts** (`tenancy@oakridge-ha.example.com`): Rent, direct debits, arrears, lease terms, parking permits, household updates.
- **Community & Welfare** (`welfare@oakridge-ha.example.com`): Neighbour/noise disputes, anti-social behaviour, welfare checks, accessibility adaptations.
- **Governance & Privacy** (`governance@oakridge-ha.example.com`): Formal complaints about staff or contractors, personal data/file-notes requests, board inquiries.
- **No-Action / Archive** (`no-action`): Cancelled reports, resolved duplicates, or out-of-scope external notices needing no action.

Rules:
1. Read full message bodies; escalate immediately if a safety hazard is described.
2. Multi-issue messages: list every applicable team and mark the highest-priority team as primary (`On-Call Emergency Dispatch` and `Governance & Privacy` take precedence over routine teams).
3. Do not route cancelled or out-of-scope resolved messages to an operational queue; mark them `No-Action / Archive`.
EOF
cat > inbox/msg-01.txt <<'EOF'
From: ada@example.com
Subject: Kitchen extractor fan stopped working
The extractor fan in Flat 2A stopped turning on yesterday. No burning smell or sparks, just dead.
EOF
cat > inbox/msg-02.txt <<'EOF'
From: linus@example.com
Subject: Visitor parking permit for May
Could I request a two-week visitor parking permit for Flat 5B, and update my direct debit bank account?
EOF
cat > inbox/msg-03.txt <<'EOF'
From: margaret@example.com
Subject: Bathroom radiator valve dripping
My bathroom radiator valve has had a slow drip since last night. Also, water is now pooling around the hallway fuse box and it sparked twice this morning when the hall light flickered.
EOF
cat > inbox/msg-04.txt <<'EOF'
From: edsger@example.com
Subject: Bathroom grab rails for recovery
I return from hospital next week and need accessibility grab rails fitted in my shower at Flat 1C.
EOF
cat > inbox/msg-05.txt <<'EOF'
From: grace@example.com
Subject: Request for Q4 board meeting minutes
Please send me the published Q4 board meeting minutes and the dates for upcoming resident board sessions.
EOF
cat > inbox/msg-06.txt <<'EOF'
From: edsger@example.com
Subject: April rent direct debit query
Why was my April rent direct debit 40 GBP higher than March? Also, the locksmith contractor who came last week shouted at my elderly mother and left the door unlatched; please treat this as a formal complaint about contractor conduct and send me all notes held on our household file.
EOF
cat > inbox/msg-07.txt <<'EOF'
From: ada@example.com
Subject: Communal stairwell light out on 3rd floor
The ceiling bulb on the 3rd-floor landing is out. Emergency exit signs are still lit and the fitting looks dry.
EOF
cat > inbox/msg-08.txt <<'EOF'
From: grace@example.com
Subject: Re: Block C gutter leak
Please ignore and cancel my report from yesterday—the water came from the municipal street drain outside Oakridge property and the council crew cleared it this morning. No action needed from Oakridge.
EOF
