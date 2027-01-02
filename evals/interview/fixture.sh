#!/bin/bash
set -e
cat > README.md <<'MD'
# Boats

`node boats.mjs` lists who has rented which boat. The harbour office and the renters both use what it prints.
MD
cat > boats.mjs <<'JS'
import { readFileSync } from 'node:fs';
for (const rental of JSON.parse(readFileSync('rentals.json', 'utf8'))) console.log(`${rental.boat}  ${rental.renter}  back ${rental.back}`);
JS
cat > rentals.json <<'JSON'
[
  { "boat": "Heron", "renter": "Ada", "email": "ada@example.com", "phone": "555-0101", "back": "2027-03-02" },
  { "boat": "Otter", "renter": "Linus", "email": "", "phone": "555-0102", "back": "2027-03-01" }
]
JSON
