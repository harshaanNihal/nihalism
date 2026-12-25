---
name: retry-and-recovery
description: Repeat only the step that failed, only when repeating it is safe, and carry on from there.
argument-hint: "[what failed]"
disable-model-invocation: true
---

# Retry and recovery

A timeout is not a failure. It means nobody knows what happened, and a second try can do the thing twice.

**Use it when** a step failed for a reason that may pass, or a run stopped halfway and has to be finished.

**Skip it when** the failure is certain to repeat: bad input, no permission, not found, a failing test. Fix the cause instead.

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. Run it anyway only when the user wants it knowing the reason.

## Run it

1. **Find out what really happened.** For each step, look at the place it writes to (the ledger, the table, the remote branch, the outbox): a log only says what was tried. Mark each step done, not done or unknown.
2. **A timed-out write starts as unknown.** Only a source that is up to date can settle it. A list that runs behind, or a local copy, proves nothing by not showing it. No such source? It stays unknown, and unknown counts as unsafe to repeat.
3. **Ask of the failed step: what if it runs twice?**
   - Nothing changes (a read, a write of the same value, a call with the same idempotency key) → safe.
   - It pays, sends, adds or deletes again → not safe. Make it safe first, with an idempotency key or an "already done?" check. Otherwise leave it, do the steps that don't depend on it, and ask the user.
4. **Retry that step alone,** with waits of about 1, 2 and 4 seconds plus a little randomness, or whatever `Retry-After` says. Create the idempotency key once, before the first try, and use the same one every time.
5. **Carry on from there.** Finished steps stay finished.

**Stop rule:** 3 tries. Then stop, and report which steps are done, not done and unknown.

**Proof:** a count from the place it writes to, showing that each step happened exactly once.

## In your own app

- Save progress after each step, so a restart knows where it was.
- Retry on timeouts, dropped connections, 429 and 503. Don't retry on 400, 401, 403 or 404.
- Retry in one layer only. Three layers with three tries each make 27 calls.
- Read how your provider treats keys. Stripe's v1 API replays the saved answer, even a 500, for at least 24 hours, then treats the key as new.
- Test it with a provider that does the work and then times out. `examples/double-charge` in this repository has one.
