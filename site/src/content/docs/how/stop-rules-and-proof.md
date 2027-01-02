---
title: Stop rules and proof
description: Why each command has a number at which it stops, and something it has to show you.
---

Every pattern command carries two lines: a **stop rule** with a number in it, and the **proof** it has to show. The repository's check script fails if a stop rule has no number. [`pick`](/nihalism/commands/pick/) has neither line. It chooses, and the command it chooses brings its own.

## Why a number

"Try again" is always possible, and every round costs tokens. The number marks the point where more of the same stops helping and something else is wrong. If all attempts of `best-of-n` fail, the brief or the check is wrong. If a plan changes twice for the same reason, it rests on something false.

## Why proof

"Done" is a claim. Studies behind these commands found [agents that claim to have read every file](https://arxiv.org/abs/2609.20812) and [agents that make a test pass instead of solving the problem](https://arxiv.org/abs/2611.23335). Proof is something you can look at: output, a count, a table.

## Three examples

### A fix that keeps coming back

[`evaluator-optimizer`](/nihalism/commands/evaluator-optimizer/) writes the check before the work and then leaves it alone.

- **Stop rule:** "3 rounds, or sooner if a round fixes nothing. Then hand over the best version and list what still fails."
- **Proof:** "the check's own output, failing before the work and passing after it, and the rest of the tests still passing."

### A run that stopped halfway

[`retry-and-recovery`](/nihalism/commands/retry-and-recovery/) finds out what happened before it repeats anything.

- **Stop rule:** "3 tries. Then report what is done, not done and unknown."
- **Proof:** "a count from the place it writes to, showing that each step marked done happened exactly once."

A log only says what was tried, so the count comes from the receiving end.

### A cause nobody knows

[`react-loop`](/nihalism/commands/react-loop/) makes one guess at a time and tests it.

- **Stop rule:** "8 turns, or 3 in a row that rule nothing out. Then report what is ruled out and what you would need to go on."
- **Proof:** "every turn's guess, test and result, and the problem switched on and off."

## All the numbers

| Command | Stops at |
| --- | --- |
| `interview` | 2 rounds of questions |
| `prompt-chaining` | 5 steps, and 1 redo for each check |
| `routing` | 3 or more items, and more than 1 in 5, unclear: redraw once, then ask |
| `parallelization` | 1 round, 5 agents |
| `tool-use` | 2 identical failures of one call: change the tool or the input |
| `react-loop` | 8 turns, or 3 in a row that rule nothing out |
| `plan-and-execute` | 2 plan changes for the same reason |
| `orchestrator-workers` | 2 rounds of workers |
| `handoff` | 1 handoff per task |
| `evaluator-optimizer` | 3 rounds, or sooner if one fixes nothing |
| `best-of-n` | 3 attempts, 5 at most, one round |
| `rag` | 3 searches for each question |
| `memory` | 3 notes for each task |
| `crew` | 2 rounds of building and checking |
| `guardrails` | 3 guardrails |
| `human-in-the-loop` | 1 question for each decision |
| `retry-and-recovery` | 3 tries |

:::caution
These numbers are instructions that Claude reads. Nothing in the plugin enforces them. If something must be enforced, you need a check in code, which is what [`guardrails`](/nihalism/commands/guardrails/) sets up.
:::

When a command stops without passing, you decide what happens next: give it something it lacked, change the check, or take over.
