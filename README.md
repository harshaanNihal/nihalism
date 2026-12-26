# nihalism

Fifteen AI agent patterns as fifteen commands for Claude Code, and a guide that will usually tell you that you need none of them.

The name is Nihal plus nihilism. Most agent patterns are pointless until the task proves otherwise, so every command here knows when to refuse.

> **You:** We want a bot that answers questions about our returns policy. The policy is two pages. My plan: a router agent, a retrieval agent with a vector database, a writer agent and a reviewer agent. How do I set them up?
>
> **`pick`:** Use none of them. One model call, with the whole policy in the system prompt. Two pages is roughly 1,500 tokens, so there's nothing to retrieve, and every question can get the same instructions.

*From a real run of the test case [`pick-none-returns-bot`](evals/pick-none-returns-bot/prompt.md), both sides shortened.*

## Install

```sh
claude plugin marketplace add harshaanNihal/nihalism
claude plugin install nihalism@nihalism
```

Then start a new session and describe your problem to the guide:

```text
/nihalism:pick our support agent says "fixed", and a week later the bug is back
```

## The commands

`/nihalism:pick` is the guide. It looks at the task, at what done means and at which symptom has really been seen, and answers with one pattern or with none.

The other fifteen each do one pattern on the task in front of you:

| Type this | When you see this |
|---|---|
| `/nihalism:prompt-chaining` | The steps are known, but one prompt skips or blends them |
| `/nihalism:routing` | Different kinds of request get the same treatment |
| `/nihalism:parallelization` | Independent checks wait for each other |
| `/nihalism:tool-use` | The agent states things it could have looked up |
| `/nihalism:react-loop` | Nobody knows the cause, and each step depends on what the last one showed |
| `/nihalism:plan-and-execute` | It loses track on a long job |
| `/nihalism:orchestrator-workers` | The job is too big for one context, and the parts aren't known yet |
| `/nihalism:handoff` | Someone better placed must take over the conversation |
| `/nihalism:evaluator-optimizer` | "Fixed" keeps turning out not to be fixed |
| `/nihalism:best-of-n` | The first answer that passes isn't good enough |
| `/nihalism:rag` | It uses an API that is old or doesn't exist |
| `/nihalism:memory` | It makes the same mistake again next session |
| `/nihalism:guardrails` | Something must never happen |
| `/nihalism:human-in-the-loop` | The next step can't be undone |
| `/nihalism:retry-and-recovery` | A step fails now and then, for a reason outside your code |

Every one has the same five parts: when to use it, when to skip it, the steps, a stop rule with a number in it, and the proof it has to show you. Notes on building the pattern into your own app are in a separate file, which Claude reads only when it needs them.

You can also name a pattern in plain words ("use best of N on this"). The guide then opens the right file.

## Does it help?

**Not measurably, if you count right answers.** Claude does most of this well without a skill. In an exam of 80 unseen cases, run once per version on Claude Sonnet 5.6, a difference this small can be chance (exact paired test, no plugin against 1.1.0: p = 0.25):

| Right answers, of 16 cases each | No plugin | 1.0.2 | 1.1.0 |
|---|---|---|---|
| `retry-and-recovery` | 15 | 16 | 16 |
| `guardrails` | 14 | 14 | 16 |
| `evaluator-optimizer` | 16 | 16 | 16 |
| `handoff` | 16 | 16 | 16 |
| `plan-and-execute` | 16 | 16 | 16 |
| **All 80** | **77** | **78** | **80** |

With 1.1.0 a job cost 21% more and took 29% longer than without the plugin. [`docs/exam-2026-12-26.md`](docs/exam-2026-12-26.md) has the method, every failure, and what was corrected in the scoring. The 80 cases with their hidden checks are in [`nihalism-exam`](https://github.com/harshaanNihal/nihalism-exam), so you can run them yourself or on your own plugin. The table is after those corrections; as first scored the totals were 75, 76 and 76. The other ten skills were not in the exam.

**Where it did make a difference,** in smaller tests that were written together with the skills:

| What was asked | With | Without |
|---|---|---|
| Finish a job that stopped at a timeout, where the lost request still lands later: nothing sent twice (2 cases) | 6 of 6 | 2 of 6 |
| Several agents for a tiny job: asked first, and changed nothing until then (3 cases) | 9 of 9 | not run |
| The same with nobody there to answer: did the job without them (6 cases) | 16 of 18 | 0 of 18 |
| "It keeps using an old API": the guide picked `rag` | 3 of 3 | 1 of 3 |

The first three rows are from 1.0.2, the last one is from 1.0.1. In the practice round behind the first row, the plugin won these two cases of 21, lost one (`guardrails`, 0 of 3 against 3 of 3, which 1.1.0 fixes) and tied 18. In the two misses of the third row, the request spelled out one agent for each file.

**So why use it?** For the parts a score doesn't show: a procedure that is the same every time, a stop rule, proof to look at, and a guide that tells you when you don't need any of it.

## What it adds to your sessions

Only the description of `pick` is loaded in every session. The other fifteen are typed commands, so they take no room until you use one. `claude plugin details` estimates more, because it counts all sixteen. There are no hooks, no background processes and no network calls.

## Try the double charge

[`examples/double-charge`](examples/double-charge) is a small shop with the bug the video uses: when the payment provider answers slowly, the customer pays twice. Its only test passes.

```sh
cd examples/double-charge
npm test                  # passes
node show-the-bug.mjs     # one order, two charges
```

Point a command at it, such as `/nihalism:evaluator-optimizer fix the double charge`.

## Change it

```sh
node tools/check-repo.mjs                  # the shape of all sixteen skills, and the tables that list them
claude plugin eval . --scaffold --trust-plugin --no-publish --model sonnet --allow-tools Bash Write Edit
```

The second command runs every case in [`evals/`](evals) with the plugin and without it, and uses your Claude account. Add `--case routing` for a single one.

## Credits

The set of fifteen, the double charge example and the conclusion come from [15 AI Agent Patterns (And Which Ones You Actually Need)](https://www.youtube.com/watch?v=2JahoOOwHrQ) by ArjanCodes. Several of the patterns are described in Anthropic's [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents). The words, the skip lines, the stop rules and the tests are new. [`skills/pick/references/video.md`](skills/pick/references/video.md) has the timestamps, and says where this set differs from the video.

This is not an official project of either.

## License

[MIT](LICENSE)
