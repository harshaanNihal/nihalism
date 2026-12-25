import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkout } from './checkout.mjs';
import { createProvider } from './payments.mjs';

const order = { id: 'order-1', customer: 'ada', amount: 4200, card: '4242 4242 4242 4242' };

test('charges a customer once when the provider answers', async () => {
  const provider = createProvider();
  const result = await checkout(order, { provider, log() {} });
  assert.equal(result.status, 'paid');
  assert.equal(provider.charges.length, 1);
});
