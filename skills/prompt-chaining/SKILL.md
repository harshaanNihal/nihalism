---
name: prompt-chaining
description: Fixed steps in a row, each working from the last one's saved output, with a check between them.
argument-hint: "[the job, or its steps]"
disable-model-invocation: true
---

# Prompt chaining

One prompt with three jobs in it tends to do one well and blur the others. Give each job its own step, and check what it made before the next step builds on it.

**Use it when** the steps are known beforehand, each uses what the one before made, and one pass skips or blends them.

**Skip it when** one prompt already does it well (write that prompt), or the next step depends on what you find (`react-loop`).

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. Run it anyway only when the user wants it knowing the reason.

## Run it

1. **Write the chain as a table before step one:** step, what it produces (a file, or something just as exact), and its gate. At most 5 steps.
2. **Make every gate pass or fail,** with a command where possible. Take the gates from the request and the input: a length limit, every ID that must arrive, every name or note that must stay out.
3. **Do one step, save its output, run its gate.** Only then start the next one.
4. **Work from the saved output** of the step before, not from your memory of the conversation. What an earlier step left out then stays out.
5. **When a gate fails,** redo that step once with the failure in hand. If it fails again, stop there and show it. A bad output passed on gets harder to find with every step.

**Stop rule:** 5 steps at most, and 1 redo for each gate.

**Proof:** the table, with each gate's real result next to it.

## In your own app

- Make each step its own model call, with a prompt for that job only.
- Write the gates as code. Ask a model to judge only what code can't.
- Give a step the saved output of the one before, not the whole history.
- Save every output, so a failed run starts again at the step that broke.
- A step that needs no judgement is plain code.
