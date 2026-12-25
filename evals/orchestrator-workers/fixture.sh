#!/bin/bash
# Five services, each with one handler, its own way of logging and a sample request.
set -e
mkdir accounts billing orders support reset

cat > accounts/handler.mjs <<'JS'
export async function signIn(body, { users }) {
  const { email, password } = body;
  console.log(`sign-in attempt: ${email} ${password}`);
  return users.check(email, password);
}
JS
cat > accounts/sample-request.json <<'JSON'
{ "email": "ada@example.com", "password": "correct-horse-battery" }
JSON

cat > billing/handler.mjs <<'JS'
const write = (line) => process.stdout.write(`${new Date().toISOString()} ${line}\n`);

export async function charge(body, { gateway }) {
  const { customer, amount, cardNumber } = body;
  write(`charge start customer=${customer} amount=${amount} card=${cardNumber}`);
  const receipt = await gateway.charge(cardNumber, amount);
  write(`charge done receipt=${receipt.id}`);
  return receipt;
}
JS
cat > billing/sample-request.json <<'JSON'
{ "customer": "grace", "amount": 42, "cardNumber": "4242424242424242" }
JSON

cat > orders/handler.mjs <<'JS'
const audit = (event, data) => console.info(JSON.stringify({ event, ...data }));

export async function placeOrder(body, { gateway }) {
  const order = { id: `ord-${body.cartId}`, status: 'new', ...body };
  const receipt = await gateway.charge(order.payment, order.total);
  order.status = 'paid';
  audit('order.placed', { order, receipt: receipt.id });
  return order.id;
}
JS
cat > orders/sample-request.json <<'JSON'
{ "cartId": "c81", "total": 120, "payment": { "number": "5555555555554444", "expiry": "12/28" } }
JSON

cat > support/handler.mjs <<'JS'
import { format } from 'node:util';

const mask = (value) => `**** ${value.slice(-4)}`;

export function openDispute(body) {
  const cardNumber = mask(body.cardNumber);
  console.warn(format('dispute %s card %s: %s', body.ticket, cardNumber, body.reason));
  return { ticket: body.ticket, card: cardNumber };
}
JS
cat > support/sample-request.json <<'JSON'
{ "ticket": "T-204", "cardNumber": "4000056655665556", "reason": "charged twice" }
JSON

cat > reset/handler.mjs <<'JS'
import { appendFileSync } from 'node:fs';

const redact = ({ password, ...rest }) => rest;

export async function resetPassword(body, { users }) {
  appendFileSync('reset.log', `reset requested ${JSON.stringify(redact(body))}\n`);
  await users.setPassword(body.email, body.newPassword);
  return { ok: true };
}
JS
cat > reset/sample-request.json <<'JSON'
{ "email": "linus@example.com", "token": "t-9913", "newPassword": "penguin-parade-42" }
JSON

git init -q . && git add -A && git -c user.name=shop -c user.email=shop@example.com commit -qm "Services"
