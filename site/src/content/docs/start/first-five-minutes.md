---
title: Your first five minutes
description: Make a small shop charge a customer twice, ask the guide about it, fix it and look at the proof.
---

You need the [plugin installed](/nihalism/start/install/), plus git and Node. The project's own checks run on Node 22.

The example is a tiny shop. Its checkout tries up to three times. Its payment provider takes the money first and answers second.

## See the bug

1. Get the example and go into its folder:

   ```sh
   git clone https://github.com/harshaanNihal/nihalism
   cd nihalism/examples/double-charge
   ```

2. Run the tests:

   ```sh
   npm test
   ```

   They pass. These are the lines that matter, with the timing removed:

   ```text
   ✔ charges a customer once when the provider answers
   ℹ tests 1
   ℹ pass 1
   ℹ fail 0
   ```

3. Now let the provider answer slowly once:

   ```sh
   node show-the-bug.mjs
   ```

   It prints:

   ```text
   checkout order-1: card 4242 4242 4242 4242, amount 4200
   checkout order-1: attempt 1 failed, The payment provider took too long to answer
   ada was charged 2 times for one order
   ```

The log also prints the whole card number. That is a second problem, for another day.

## Ask the guide

Start Claude Code in the same folder:

```sh
claude
```

Then type:

```text
/nihalism:pick a slow answer from the payment provider makes the customer pay twice. Which pattern does fixing it need? Advice only.
```

Look for four things in the answer: the pick, the symptom that earns it, what it costs, and what would make you drop it. The pick can be "none". That is the guide's default.

## Follow it

If the pick is none, ask for the fix:

```text
Fix it. First write a test that shows the double charge and run it, then change the code.
```

If the guide names a pattern, type that command instead. For example:

```text
/nihalism:evaluator-optimizer fix the double charge
```

Claude Code may ask before it edits a file or runs a command. That depends on your [permission mode](https://code.claude.com/docs/en/permission-modes).

## See the proof

Look for these three in the answer. If one is missing, ask for it.

- A test for the double charge that **failed** before the change.
- The same test passing after it.
- The old test still passing.

Then check for yourself, in your terminal:

```sh
npm test
node show-the-bug.mjs
```

`npm test` should report no failures. `show-the-bug.mjs` was written to succeed while the bug is there, so a fix changes how it ends:

| Last thing you see | What the fix did |
| --- | --- |
| `ada was charged 1 times for one order` | The customer pays once. The script now exits with code 1, which is expected. |
| The error `The payment provider took too long to answer` | The checkout gave up instead of retrying. The customer paid once, but the checkout reports a failure. |
| `ada was charged 2 times for one order` | Nothing. The bug is still there. |

To put the changed files back, run `git restore .`. A new test file stays until you delete it.
