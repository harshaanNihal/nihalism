---
title: The bug that keeps coming back
description: When your agent says fixed and the bug returns, write a check that fails first and make the fix pass it.
---

Your agent says "fixed". Later the same bug is back.

The writer is the worst judge of its own work. [`/nihalism:evaluator-optimizer`](/nihalism/commands/evaluator-optimizer/) gives the judging to something else, and a test beats a model at it. Claude often manages without the command: in the [exam](/nihalism/proof/exam/), Claude Sonnet 5.6 with no plugin passed all 16 cases for this skill.

This guide uses a [small shop](https://github.com/harshaanNihal/nihalism/tree/main/examples/double-charge) with a real bug. You need Node.js and [the plugin](/nihalism/start/install/).

```sh
git clone https://github.com/harshaanNihal/nihalism
cd nihalism/examples/double-charge
```

## See the bug yourself

```sh
node --test
node show-the-bug.mjs
```

The only test passes. The second command prints this:

```text
checkout order-1: card 4242 4242 4242 4242, amount 4200
checkout order-1: attempt 1 failed, The payment provider took too long to answer
ada was charged 2 times for one order
```

The provider takes the money first and answers second. `checkout.mjs` reads a slow answer as a failure and charges again. The test only covers a provider that answers on time.

<!-- diagram: A sequence between two boxes, "checkout.mjs" and "payment provider". Arrows in order: (1) checkout.mjs to payment provider, "charge 4200"; (2) payment provider to itself, "takes the money, charge 1"; (3) payment provider to checkout.mjs, "took too long to answer"; (4) checkout.mjs to payment provider, "charge 4200 again"; (5) payment provider to itself, "takes the money, charge 2"; (6) payment provider to checkout.mjs, "receipt". Caption: "One order, two charges". -->

## Write a check that fails first

Passing means this: the provider is slow once, the order ends up paid, and ada is charged once. Save it as `slow-answer.test.mjs`:

```js
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkout } from './checkout.mjs';
import { createProvider } from './payments.mjs';

const order = { id: 'order-1', customer: 'ada', amount: 4200, card: '4242 4242 4242 4242' };

test('charges a customer once when the provider answers slowly', async () => {
  const provider = createProvider({ slowAnswers: 1 });
  const result = await checkout(order, { provider, log() {} });
  assert.equal(result.status, 'paid');
  assert.equal(provider.charges.length, 1);
});
```

Run the tests again:

```sh
node --test
```

One test passes and one fails. These are the lines to read, cut from the output:

```text
✖ charges a customer once when the provider answers slowly (0.742625ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:

  2 !== 1
```

It fails for the right reason: two charges where the test wants one. A check that has never failed proves nothing.

## What to type

Start Claude Code in the same folder:

```text
/nihalism:evaluator-optimizer fix the double charge
```

The skill skips itself when a test for exactly this already exists, and you saved one. It tells Claude to say so in one sentence, then do the plain version: fix the code and run the test. Your test still decides. To watch the command write the check itself, delete `slow-answer.test.mjs` first.

## What a good answer shows

- The check failing before the change, in its own output.
- The same check passing after it.
- The rest of the tests still passing.

The shop's provider accepts an `idempotencyKey` and charges each key once. So in `checkout.mjs`, every try for one order should send the same key. A new key for each try still charges twice.

Then see the bug once more:

```sh
node show-the-bug.mjs
```

With one key on every try, the last line reads `ada was charged 1 times for one order`. The script now exits with code 1: it is the one thing here that is unhappy when the shop works.

## When it stops

When the pattern runs, it stops after 3 rounds, or sooner if a round fixes nothing. You get the best version and a list of what still fails. The writer may not edit the check, skip it or add a special case for it. A wrong check gets changed in the open.

## If it still fails

- Run the check yourself and read what fails.
- Ask whether the check is right. Passing has to mean what you want.
- If nobody knows the cause, use [`/nihalism:react-loop`](/nihalism/commands/react-loop/): one guess at a time until you can turn the problem on and off.
- If the check passes and the bug returns, the check was too narrow. Yours covers one slow answer in one call. It says nothing about `checkout` being called twice for one order. Write a check for what happened and see it fail.

:::caution
The shop's provider is a stand-in that keeps keys in memory. Read how your real provider treats them. Stripe's v1 API replays a saved answer for at least 24 hours, then treats the key as new.
:::
