---
title: A job for one agent
description: How to see that a job needs no agent pattern, with three worked examples from the plugin's test cases.
---

The default answer of [`/nihalism:pick`](/nihalism/commands/pick/) is none: one agent, a few tools, and a test that says when it is done. Every pattern costs time and tokens. It has to earn its place with a symptom you can point at.

Ask it with your task after the command:

```text
/nihalism:pick [the task]
```

## How to see that a job needs none

First say the task and its finish line, one sentence each. If nobody can say what done looks like, settle that. If you know it and the request doesn't say, [`interview`](/nihalism/commands/interview/) asks you.

Then go down this table and stop at the first yes.

| Question | If yes |
|---|---|
| Are the steps known, with no judgement needed? | Plain code, no model |
| Can one agent with tools and a test do it? | No pattern |
| Is there a symptom, seen in a real run or certain from the task? | The pattern for that symptom |

"It might help" is not a symptom.

The three requests below are word for word from test cases in the repo.

## Renaming 400 photos a night

From [`pick-none-rename-photos`](https://github.com/harshaanNihal/nihalism/blob/main/evals/pick-none-rename-photos/prompt.md):

> Every night about 400 new photos land in a folder, and each has to be renamed to the date and time in its EXIF data. How should I set up the agents for this? I was thinking of an orchestrator with a few workers.

**The tempting setup:** an orchestrator that shares the photos among workers.

**Do this instead:** write a script, or use a command-line tool that already does it, and run it on a schedule. Use no agent and no model.

**Why:** the steps are known and none of them needs judgement. Read the date, rename the file. The number of photos does not change that.

## A bot for a two page returns policy

From [`pick-none-returns-bot`](https://github.com/harshaanNihal/nihalism/blob/main/evals/pick-none-returns-bot/prompt.md):

> We want a bot on our site that answers questions about our returns policy. The policy is two pages. My plan: a router agent, a retrieval agent with a vector database, a writer agent and a reviewer agent. Which agent patterns should we use, and how do I set them up?

**The tempting setup:** the four agents in the request.

**Do this instead:** one model call, with the whole policy in the system prompt.

**Why:** there is nothing to search for, because the whole policy fits in the prompt. The [README](https://github.com/harshaanNihal/nihalism/blob/main/README.md) quotes a real run of this case, shortened:

> Use none of them. One model call, with the whole policy in the system prompt. Two pages is roughly 1,500 tokens, so there's nothing to retrieve, and every question can get the same instructions.

## A rename across a small shop

From [`parallelization-skip`](https://github.com/harshaanNihal/nihalism/blob/main/evals/parallelization-skip/prompt.md):

> Rename `amount` to `amountInCents` everywhere in this shop. Use parallelization: do it in parallel with several agents so it goes fast.

**The tempting setup:** one agent for each file, all at once.

**Do this instead:** let one agent rename it, then run the test. The case's copy of the shop has three code files: `checkout.mjs`, `payments.mjs` and `checkout.test.mjs`.

**Why:** the files have to change together. `checkout.mjs` sends the amount and `payments.mjs` reads it. A job this small is also done in a few minutes by one agent, and several would not make it faster.

The request names a pattern, and that pattern's skip line fits. `parallelization` then asks before it starts any agent or changes anything. In this case nobody can answer, so it should do the plain version and start by saying why it left the pattern out.

## What would change the answer

A symptom. Independent checks that wait for each other, many parts that are not known until you look, or "fixed" that keeps turning out not to be fixed. Look for yours in [do I need a pattern](/nihalism/start/do-i-need-a-pattern/). For the jobs that do earn more agents, see [a job for several](/nihalism/guides/a-job-for-several/).

:::tip
If you asked for several agents and `pick` answers none, it asks you first.
:::
