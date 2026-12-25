---
name: evaluator-optimizer
description: One writes, another checks, and the work goes back until it passes. A test beats a model as the checker. Includes reflection, the cheap version.
argument-hint: "[what has to be right]"
disable-model-invocation: true
---

# Evaluator-optimizer

Writing and checking are two jobs. The writer is the worst judge of its own work, so something else decides when it is done.

**Use it when** passing can be checked, and work keeps coming back as finished when it isn't.

**Skip it when** nobody can say what passing looks like (settle that first), or a test for exactly this already exists (just run it).

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. Run it anyway only when the user wants it knowing the reason.

## Run it

1. **Write the check before the work.** The best check is a command that fails now and can pass only when the request is met. For a bug, that is a test that shows the bug. Run it and see it fail for the right reason. A check that has never failed proves nothing.
2. **No command can judge it?** Write three to five yes/no questions from the request, such as "Does every price show its currency?"
3. **Write.** From here the check is frozen: the writer doesn't edit it, skip it or add a special case for it. If the check is wrong, say so and change it in the open.
4. **Check.** Run the command. For questions, start a fresh subagent with the Agent tool, not a fork. Give it the request, the result and the questions, and nothing about how the work was done. It answers yes or no, each with evidence.
5. **Send the failures back word for word** and return to step 3.

**Stop rule:** 3 rounds, or sooner if a round fixes nothing. Then hand over the best version and list what still fails.

**Proof:** the check's own output, failing before the work and passing after it, and the rest of the tests still passing.

## Reflection, the cheap version

The same agent rereads its work once, against questions taken from the request. It catches slips, not wrong beliefs: an agent that misread the request will misread it again. Report the result as "self-checked", never as "verified".

## In your own app

- The evaluator returns data, such as `{ pass, failures }`. Your code decides whether to loop, and holds the limit.
- Try the evaluator on outputs you know are bad. One that passes everything is worse than none.
- Keep every verdict. The failures that repeat belong in the writer's prompt.
