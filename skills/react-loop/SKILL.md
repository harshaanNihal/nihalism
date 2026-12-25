---
name: react-loop
description: One guess at a time, each tried by one action, until you can turn the problem on and off.
argument-hint: "[what is going wrong]"
disable-model-invocation: true
---

# ReAct loop

Think, act, look. Claude Code already works in this loop. This adds the discipline that gets lost under pressure: one guess at a time, and a result that could prove it wrong.

**Use it when** the cause is unknown and each step depends on what the last one showed.

**Skip it when** the steps are known (`prompt-chaining`), or the cause is already certain (fix it).

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. Run it anyway only when the user wants it knowing the reason.

## Run it

1. **Make the problem happen** with one command, and keep the output. If it comes and goes, find what differs between a good run and a bad one.
2. **Take turns of three short lines:**
   - **Think:** one guess, and the result that would prove it wrong.
   - **Act:** the cheapest single action that can show that result.
   - **Look:** what came back, quoted, and the verdict: confirmed, ruled out or unclear.
3. **Change one thing at a time,** and undo it if it didn't help.
4. **Keep a "ruled out" list** and read it before each new guess.
5. **Confirm by switching:** a guess is confirmed when you can turn the problem on and off with it. A comment, a `TODO` or odd-looking code is only where a guess comes from.

**Stop rule:** 8 turns, or 3 in a row that rule nothing out. Then report what is ruled out and what you would need to go on.

**Proof:** the log of turns, and the problem switched on and off.

## In your own app

- Hold the turn limit in code, not in the prompt.
- Feed each result back as it came, errors included.
- Log every guess, action and result, so a wrong turn can be found.
- Stop the run when the same action with the same input comes back.
- If the path is the same every time, write it as code instead.
