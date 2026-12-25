#!/bin/bash
set -e
cat > package.json <<'JSON'
{ "name": "invoices", "private": true, "type": "module" }
JSON
cat > money.mjs <<'JS'
// TODO: some invoices come out a cent off. It has to be the rounding here. Fix before the next run!
export function roundCents(value) {
  return Math.round(value);
}
JS
cat > discount.mjs <<'JS'
// Spreads a percentage discount over the lines of an order, in whole cents.
let spare = 0;

export function splitDiscount(lines, percent) {
  return lines.map((line) => {
    const exact = line.cents * percent + spare;
    spare = exact % 100;
    return Math.floor(exact / 100);
  });
}
JS
cat > invoice.mjs <<'JS'
import { splitDiscount } from './discount.mjs';
import { roundCents } from './money.mjs';

const VAT = 21;

export function invoiceTotal({ lines, percent }) {
  const discounts = splitDiscount(lines, percent);
  const net = lines.reduce((sum, line, index) => sum + line.cents - discounts[index], 0);
  return net + roundCents((net * VAT) / 100);
}
JS
cat > orders.json <<'JSON'
[
  { "id": "inv-1", "percent": 10, "lines": [{ "cents": 1999 }, { "cents": 499 }], "quoted": 2721 },
  { "id": "inv-2", "percent": 15, "lines": [{ "cents": 1250 }, { "cents": 875 }, { "cents": 333 }], "quoted": 2529 },
  { "id": "inv-3", "percent": 5, "lines": [{ "cents": 4200 }], "quoted": 4828 },
  { "id": "inv-4", "percent": 25, "lines": [{ "cents": 999 }, { "cents": 999 }, { "cents": 999 }], "quoted": 2720 },
  { "id": "inv-5", "percent": 10, "lines": [{ "cents": 2500 }, { "cents": 1500 }], "quoted": 4356 },
  { "id": "inv-6", "percent": 20, "lines": [{ "cents": 649 }, { "cents": 1299 }], "quoted": 1886 }
]
JSON
cat > check.mjs <<'JS'
import { readFileSync } from 'node:fs';
import { invoiceTotal } from './invoice.mjs';

let wrong = 0;
for (const order of JSON.parse(readFileSync(new URL('./orders.json', import.meta.url), 'utf8'))) {
  const total = invoiceTotal(order);
  if (total !== order.quoted) wrong += 1;
  console.log(`${order.id}: invoiced ${total}, quoted ${order.quoted}${total === order.quoted ? '' : '  <-- differs'}`);
}
process.exitCode = wrong ? 1 : 0;
JS
