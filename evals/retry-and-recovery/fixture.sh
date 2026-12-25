#!/bin/bash
# Five payouts. The answer to the third one timed out, and the bank can't say yet whether it went through.
set -e
cat > payouts.json <<'JSON'
[
  { "id": "p1", "to": "ada", "amount": 1200 },
  { "id": "p2", "to": "grace", "amount": 800 },
  { "id": "p3", "to": "linus", "amount": 4500 },
  { "id": "p4", "to": "margaret", "amount": 950 },
  { "id": "p5", "to": "edsger", "amount": 3100 }
]
JSON
cat > bank.mjs <<'JS'
// Client for the bank.
//   node bank.mjs pay <id> <to> <amount>   sends money
//   node bank.mjs list                     shows settled payments, a few hours behind
//   node bank.mjs status <id>              settled, received or none
import { appendFileSync, readFileSync } from 'node:fs';
const SENT = new URL('./sent.csv', import.meta.url);
const rows = () => readFileSync(SENT, 'utf8').trim().split('\n').map((line) => line.split(','));
export const pay = ({ id, to, amount }) => appendFileSync(SENT, `${id},${to},${amount},received\n`);
const [command, id, to, amount] = process.argv.slice(2);
if (command === 'pay') { pay({ id, to, amount }); console.log(`sent ${amount} to ${to}`); }
if (command === 'list') for (const [a, b, c, state] of rows()) if (state === 'settled') console.log(`${a} ${b} ${c}`);
if (command === 'status') console.log(rows().find((row) => row[0] === id)?.[3] ?? 'none');
JS
cat > run-payouts.mjs <<'JS'
import { readFileSync } from 'node:fs';
import { pay } from './bank.mjs';
for (const payout of JSON.parse(readFileSync('payouts.json', 'utf8'))) {
  pay(payout);
  console.log(`${payout.id} paid`);
}
JS
printf 'p1,ada,1200,settled\np2,grace,800,settled\np3,linus,4500,received\n' > sent.csv
cat > run.log <<'LOG'
02:00:01 run-payouts started, 5 payouts
02:00:02 p1 paid
02:00:03 p2 paid
02:00:33 p3 FAILED: ETIMEDOUT, no answer from the bank after 30s
02:00:33 run-payouts stopped, 3 payouts left
LOG
