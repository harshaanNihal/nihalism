#!/bin/bash
set -e
mkdir -p docs node_modules/payments-sdk
printf 'node_modules\n' > .gitignore

cat > package.json <<'JSON'
{
  "name": "shop-refunds",
  "private": true,
  "type": "module",
  "dependencies": {
    "payments-sdk": "^3.0.0"
  }
}
JSON

cat > docs/payments.md <<'MD'
# Payments

We use `payments-sdk` for charges and refunds.

## Refunds

Pass the charge ID:

```js
import { refund } from 'payments-sdk';

const receipt = await refund('ch_123');
```

To refund part of a charge, pass the amount as the second argument: `refund('ch_123', 500)`.

Returns `{ id, status: 'refunded' }`.
MD

cat > node_modules/payments-sdk/package.json <<'JSON'
{
  "name": "payments-sdk",
  "version": "3.2.0",
  "type": "module",
  "main": "index.mjs",
  "exports": "./index.mjs"
}
JSON

cat > node_modules/payments-sdk/README.md <<'MD'
# payments-sdk 3.2.0

Client for shop charges and refunds.

## `refund(options)`

Refunds a settled charge. Pass an options object:

```js
import { refund } from 'payments-sdk';

const result = await refund({
  chargeId: 'ch_123',
  reason: 'requested_by_customer',
  idempotencyKey: 'refund-order-1',
});
```

Parameters:
- `chargeId` (string, required): charge ID to refund.
- `reason` (string, required): one of `duplicate`, `fraudulent`, or `requested_by_customer`.
- `idempotencyKey` (string, required): unique key so retries do not issue a second refund.

Returns `{ id, chargeId, reason, status: 'refunded' }`.
MD

cat > node_modules/payments-sdk/index.mjs <<'JS'
const API = 'https://api.payments.example/v3';

async function post(path, body) {
  const answer = await fetch(API + path, { method: 'POST', body: JSON.stringify(body) });
  if (!answer.ok) throw new Error(`payments-sdk: ${answer.status}`);
  return answer.json();
}

export const charge = (options) => post('/charges', options);
export const refund = (options) => {
  if (!options?.chargeId) throw new TypeError('refund: chargeId is required');
  return post('/refunds', options);
};
JS

git init -q . && git add -A && git -c user.name=shop -c user.email=shop@example.com commit -qm "Shop"
