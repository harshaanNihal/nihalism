---
title: Patterns in your own app
description: What each of the fifteen patterns becomes in code when you build an agent into your own product.
---

This page is for code that runs a pattern itself, such as an agent you ship. You don't need the plugin to use it. If you write that code with Claude Code, each pattern's command also reads these notes.

Start with [no pattern](/nihalism/start/do-i-need-a-pattern/) here too, until a symptom asks for one.

## The fifteen in code

Each name links to its full notes.

| Pattern | What it becomes in your code |
|---|---|
| [Prompt chaining](https://github.com/harshaanNihal/nihalism/blob/main/skills/prompt-chaining/references/your-app.md) | One model call for each step, with gates written as code between them. |
| [Routing](https://github.com/harshaanNihal/nihalism/blob/main/skills/routing/references/your-app.md) | A router that returns one name from a fixed list, where anything else counts as `unclear`. |
| [Parallelization](https://github.com/harshaanNihal/nihalism/blob/main/skills/parallelization/references/your-app.md) | Calls started together, each with a time limit and the same answer shape, and a cap on how many run at once. |
| [Tool use](https://github.com/harshaanNihal/nihalism/blob/main/skills/tool-use/references/your-app.md) | Tools described with as much care as the prompt, which return errors as text the model can act on. |
| [ReAct loop](https://github.com/harshaanNihal/nihalism/blob/main/skills/react-loop/references/your-app.md) | A loop with its turn limit in code, which stops when the same action with the same input comes back. |
| [Plan and execute](https://github.com/harshaanNihal/nihalism/blob/main/skills/plan-and-execute/references/your-app.md) | A plan stored as data, where your code marks a step done from the check's result. |
| [Orchestrator and workers](https://github.com/harshaanNihal/nihalism/blob/main/skills/orchestrator-workers/references/your-app.md) | Workers that return data in a fixed shape, with only the tools they need and limits held in code. |
| [Handoff](https://github.com/harshaanNihal/nihalism/blob/main/skills/handoff/references/your-app.md) | The case passed on in a fixed schema, with permissions checked again on the receiving side. |
| [Evaluator-optimizer](https://github.com/harshaanNihal/nihalism/blob/main/skills/evaluator-optimizer/references/your-app.md) | An evaluator that returns data such as `{ pass, failures }`, while your code decides whether to loop. |
| [Best of N](https://github.com/harshaanNihal/nihalism/blob/main/skills/best-of-n/references/your-app.md) | Attempts with different approaches or seeds, a pass or fail gate, then a ranking. |
| [RAG](https://github.com/harshaanNihal/nihalism/blob/main/skills/rag/references/your-app.md) | An index that keeps source and version with each piece, and a search that can answer "nothing found". |
| [Memory](https://github.com/harshaanNihal/nihalism/blob/main/skills/memory/references/your-app.md) | Saved notes with a date and an expiry rule, with secrets and personal details kept out of shared memory. |
| [Guardrails](https://github.com/harshaanNihal/nihalism/blob/main/skills/guardrails/references/your-app.md) | A check inside the tool's own code, where the model can't skip it. |
| [Human in the loop](https://github.com/harshaanNihal/nihalism/blob/main/skills/human-in-the-loop/references/your-app.md) | A tool that can't act without an approval the model has no way to create. |
| [Retry and recovery](https://github.com/harshaanNihal/nihalism/blob/main/skills/retry-and-recovery/references/your-app.md) | One layer of retries that repeats only what is safe to repeat. |

## Guardrails

An example from a [test case](https://github.com/harshaanNihal/nihalism/blob/main/evals/pick-refund-9000/prompt.md): a support agent refunded 9,000 euros on a 90 euro order. A second agent watching the first is not the main fix. The fix is code that blocks a refund above what was paid, a person who approves large refunds, or both.

- Put the check in the tool's code. A sentence in the prompt only saves wasted calls.
- Treat what the model sends like input from a stranger. Check type and range.
- Check and act in one step, with a lock or a database constraint. Two calls at the same moment both pass a check that reads first and writes later.
- Return the refusal as text the model can use, and log it.

To prove it, show that the bad case is blocked, that everyday actions still pass, and that an attempt to get around it fails.

## Retry and recovery

A timeout is not a failure. It means nobody knows what happened, and a second try can do the thing twice.

- Retry only what is safe to repeat, on timeouts, dropped connections, 429 and 503. Never on 400, 401, 403 or 404.
- Make one idempotency key before the first try and send it with every try.
- Retry in one layer only. Three layers of three tries make 27 calls.
- Read how your provider treats keys. [Stripe's v1 API](https://docs.stripe.com/api/idempotent_requests) replays the saved answer, even a 500, for at least 24 hours, then treats the key as new.
- Test with a provider that does the work and then times out. The [double charge example](https://github.com/harshaanNihal/nihalism/tree/main/examples/double-charge) has one.

## Human in the loop

Do what can be undone, then wait for a person before what can't.

- Enforce the wait in code. The tool that acts needs an approval the model can't create.
- Tie an approval to the exact targets and amounts, and let it expire.
- Show the approver values read from your data, not the model's summary of them.
- When nobody answers, do nothing.
- Save the pending action, so a yes tomorrow still works.

<!-- diagram: Boxes: "model asks for an action", "your code saves the pending action", "approver sees targets and amounts read from your data", "approval for exactly these, with an expiry", "tool acts", "nothing happens". Arrows: "model asks for an action" to "your code saves the pending action"; "your code saves the pending action" to "approver sees targets and amounts read from your data"; from the approver box to "approval for exactly these, with an expiry", labelled "yes"; from the approval box to "tool acts"; from the approver box to "nothing happens", labelled "no answer". No arrow goes from the model to the approval box. -->
