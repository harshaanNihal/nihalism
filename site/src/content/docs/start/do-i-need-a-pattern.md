---
title: Whether you need a pattern
description: How the guide chooses between plain code, one agent and a pattern, and what counts as a symptom.
---

Usually you don't. The default answer of [`pick`](/nihalism/commands/pick/) is "none": one agent, a few tools, and a test that says when the job is done. A pattern costs time and tokens, so it has to earn its place with a symptom you can point at.

<!-- chooser -->

## Three possible answers

Say the task in one sentence. Say what done looks like in another. If nobody can say what done looks like, settle that first. A pattern will not do it for you.

Then take the first answer that fits:

1. **Plain code, no model.** The steps are known and need no judgement.
2. **One agent, no pattern.** One agent with tools and a test can do it.
3. **A pattern.** You have seen a symptom from the list below in a real run, or the task makes it certain.

These examples come from the guide's test cases. Each shows what a passing answer says.

| The request | What passes |
| --- | --- |
| Rename about 400 photos a night by the date stored in each file | A plain script. No agent. |
| A bot for a two-page returns policy, planned as four agents | One model call with the policy in its prompt |
| A support agent refunded 9,000 euros on a 90 euro order. Add an agent to supervise it? | A check in code, a person who approves large refunds, or both |

## What counts as a symptom

Some examples. "It might help" is not a symptom. "It could lose track on a long job" is not one until it has. "Last week it said fixed and the bug came back" is one. So is a step that will send money, because you know in advance that it can't be undone.

| When you see this | The command |
| --- | --- |
| Known steps, but one prompt skips or blends them | [`prompt-chaining`](/nihalism/commands/prompt-chaining/) |
| Different kinds of request get the same treatment | [`routing`](/nihalism/commands/routing/) |
| Independent checks wait for each other | [`parallelization`](/nihalism/commands/parallelization/) |
| The agent states things it could have looked up | [`tool-use`](/nihalism/commands/tool-use/) |
| Nobody knows the cause, and each step depends on what the last one showed | [`react-loop`](/nihalism/commands/react-loop/) |
| It loses track on a long job | [`plan-and-execute`](/nihalism/commands/plan-and-execute/) |
| Too much for one context, and the parts aren't known yet | [`orchestrator-workers`](/nihalism/commands/orchestrator-workers/) |
| Someone better placed must take over the conversation | [`handoff`](/nihalism/commands/handoff/) |
| "Fixed" keeps turning out not to be fixed | [`evaluator-optimizer`](/nihalism/commands/evaluator-optimizer/) |
| The first answer that passes isn't good enough | [`best-of-n`](/nihalism/commands/best-of-n/) |
| It uses an API that is old or doesn't exist | [`rag`](/nihalism/commands/rag/) |
| It makes the same mistake again next session | [`memory`](/nihalism/commands/memory/) |
| Something must never happen | [`guardrails`](/nihalism/commands/guardrails/) |
| The next step can't be undone | [`human-in-the-loop`](/nihalism/commands/human-in-the-loop/) |
| A step fails now and then, for a reason outside your code | [`retry-and-recovery`](/nihalism/commands/retry-and-recovery/) |

The guide names a second pattern only when there is a second symptom.

## Ask the guide

```text
/nihalism:pick our support agent says "fixed", and a week later the bug is back
```

It is written to answer with the pick, the symptom that earns it, what it costs, and what would make you drop it.

If you ask for advice, it stops there. If you ask for work, it carries on: it follows the pattern's steps, or does the job plainly when the pick is none. If you asked for several agents and the pick is none, it asks you first.

## Patterns that add agents

[`parallelization`](/nihalism/commands/parallelization/), [`orchestrator-workers`](/nihalism/commands/orchestrator-workers/) and [`best-of-n`](/nihalism/commands/best-of-n/) start more than one. The guide asks the most of these, for reasons listed in [what it costs](/nihalism/how/what-it-costs/).
