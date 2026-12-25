#!/bin/bash
set -e
node <<'JS'
const { writeFileSync } = require('node:fs');

const PRICES = [1900, 2900, 4200, 4900, 9900];
const set = (...numbers) => new Set(numbers);
const twice = set(3, 9, 14, 20, 27, 31, 38, 44, 52, 57, 63, 68, 74, 79, 85, 92, 101, 108, 115, 122, 129, 136, 143, 154, 182, 219);
const refunded = set(11, 58, 97, 140);
const declined = set(6, 24, 49, 71, 88, 111, 133, 147, 163);
const exportedAgain = set(17, 46, 83, 119, 150, 201);
const returned = set(33, 66, 124, 188, 247, 301);
const orderedAgain = set(5, 22, 41, 60, 77, 96, 112, 131, 160, 205, 240, 290);

const stamp = (seconds) => new Date(Date.UTC(2026, 10, 1, 8) + seconds * 1000).toISOString().replace('.000Z', 'Z');
const rows = [];
const refunds = [];
let next = 10001;
const charge = (order, customer, amount, status, at) => {
  const id = `ch_${next++}`;
  rows.push({ id, line: [id, order, customer, amount, status, stamp(at)].join(',') });
  return id;
};
const refund = (chargeId, amount, reason, at) =>
  refunds.push([`re_${501 + refunds.length}`, chargeId, amount, reason, stamp(at)].join(','));

let order = 1000;
for (let i = 0; i < 348; i += 1) {
  order += 1;
  const who = (i * 37) % 151;
  const customer = `cus_${101 + who}`;
  const amount = PRICES[(who + (i % 5 === 0 ? 1 : 0)) % PRICES.length];
  const at = i * 5820;
  const id = `ord_${order}`;
  if (declined.has(i)) charge(id, customer, amount, 'failed', at - 20);
  const first = charge(id, customer, amount, 'succeeded', at);
  if (twice.has(i)) charge(id, customer, amount, 'succeeded', at + 31);
  if (refunded.has(i)) refund(charge(id, customer, amount, 'succeeded', at + 31), amount, 'duplicate', at + 90000);
  if (returned.has(i)) refund(first, amount, 'returned', at + 400000);
  if (orderedAgain.has(i)) {
    order += 1;
    charge(`ord_${order}`, customer, amount, 'succeeded', at + 45);
  }
}

const lines = rows.map((row) => row.line);
[...exportedAgain].reverse().forEach((i) => {
  const customer = `cus_${101 + ((i * 37) % 151)}`;
  const at = rows.findIndex((row, index) => index >= i && row.line.split(',')[2] === customer);
  lines.splice(at + 23, 0, rows[at].line);
});

writeFileSync('orders.csv', ['charge_id,order_id,customer,amount_cents,status,created_at', ...lines, ''].join('\n'));
writeFileSync('refunds.csv', ['refund_id,charge_id,amount_cents,reason,created_at', ...refunds, ''].join('\n'));
JS
