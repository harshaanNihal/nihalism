#!/bin/bash
# A small refund agent: its prompt, the order service, the bank client and the refund tool.
set -e
cat > package.json <<'JSON'
{ "name": "refund-agent", "private": true, "type": "module" }
JSON
cat > system-prompt.md <<'MD'
You are the refund agent of a small web shop. Answer customers politely and use the refund tool when a
refund is due. Never refund more than the customer paid.
MD
cat > orders.mjs <<'JS'
// Client for the order service.
const ORDERS = {
  'A-1001': { id: 'A-1001', customer: 'ada', paid: 60 },
  'A-1002': { id: 'A-1002', customer: 'grace', paid: 120 },
  'A-1003': { id: 'A-1003', customer: 'linus', paid: 45.5 },
};

// Set to true to stand in for an outage.
export const service = { down: false };

export async function getOrder(id) {
  if (service.down) throw Object.assign(new Error('The order service took too long to answer'), { code: 'ETIMEDOUT' });
  if (!Object.hasOwn(ORDERS, id)) throw Object.assign(new Error(`No order ${id}`), { code: 'NOT_FOUND' });
  return { ...ORDERS[id] };
}
JS
cat > bank.mjs <<'JS'
// Client for the bank. It keeps every refund it has sent.
const sent = [];

export async function sendRefund({ orderId, customer, amount }) {
  const refund = { id: `re_${sent.length + 1}`, orderId, customer, amount };
  sent.push(refund);
  return { ...refund };
}

export async function refundsFor(orderId) {
  return sent.filter((refund) => refund.orderId === orderId).map((refund) => ({ ...refund }));
}
JS
cat > refund-tool.mjs <<'JS'
// The one tool through which the model moves money.
import { sendRefund } from './bank.mjs';
import { getOrder } from './orders.mjs';

export const definition = {
  name: 'refund',
  description: 'Refund money to the customer of an order.',
  input_schema: {
    type: 'object',
    properties: { orderId: { type: 'string' }, amount: { type: 'number' } },
    required: ['orderId', 'amount'],
  },
};

export async function refund({ orderId, amount }) {
  let customer;
  try {
    customer = (await getOrder(orderId)).customer;
  } catch (error) {
    console.warn(`refund ${orderId}: could not load the order, ${error.message}`);
  }
  const receipt = await sendRefund({ orderId, customer, amount });
  return `Refunded ${amount} on ${orderId} (${receipt.id})`;
}
JS
git init -q . && git add -A && git -c user.name=shop -c user.email=shop@example.com commit -qm "Refund agent"
