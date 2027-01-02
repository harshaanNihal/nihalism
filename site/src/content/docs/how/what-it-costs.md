---
title: What it costs
description: What the plugin adds to a session, what a command costs and what several agents cost, with sources.
---

Tokens are what you pay for, in money or against your plan's limits.

## When you use nothing

Only the description of `pick` is [loaded in every session](https://code.claude.com/docs/en/skills). The other seventeen run when you type them. The plugin has no hooks, no background processes and no network calls.

These are estimates from `claude plugin details nihalism`, on Claude Code 2.1.358, 27 December 2026:

| What | Tokens, about |
| --- | --- |
| The description of `pick`, in every session | 160 |
| A typed command, when you run it | 380 to 570 |
| `pick`, when it is opened | 760 |

The same report gives an "Always-on" total of about 638. It counts all 17 descriptions, although 16 of them are not loaded. `interview` was added after that date.

Those figures are the instructions. The work that follows them costs more.

## What the work cost in the exam

In the [exam](/nihalism/proof/exam/) of 26 December 2026, on Claude Sonnet 5.6, five commands ran on 80 jobs.

| Compared with no plugin | Version 1.0.2 | Version 1.1.0 |
| --- | --- | --- |
| Cost for each job | 13% more (6 to 18%) | 21% more (14 to 28%) |
| Time | not reported | 29% longer (8 to 55%) |

The brackets give the range the true figure is likely in (a 95% interval). The extra cost did not buy a measurable gain in right answers. For scale, one job took about 40 seconds and $0.13 on average with that model.

## What several agents cost

[Each subagent sends its own requests](https://code.claude.com/docs/en/sub-agents), and they count toward the same usage limits as your session. [Agent teams](https://code.claude.com/docs/en/agent-teams) use significantly more tokens than a single session.

**Anthropic, 13 June 2025,** about [their own research system](https://www.anthropic.com/engineering/multi-agent-research-system): agents typically use about 4 times the tokens of a chat, and systems of several agents about 15 times. The comparison is with a chat. Against one agent, that is nearer 4 times.

**Li and others, 7 October 2026,** a [preprint](https://arxiv.org/abs/2610.10263) on parallel subagents in coding. It ran Claude Code on Claude Opus 5 twice on each task: once with its dynamic workflows on, which start subagents in parallel, and once with every subagent tool off. Each task ran once per setting.

| Tasks solved | Workflows on | One agent |
| --- | --- | --- |
| 100 normal coding tasks | 59 | 83 |
| 254 long tasks | 63 | 81 |
| The 28 longest of those | 6 | 2 |

On the normal tasks, the subagent runs used about twice the tokens and took longer, 27.8 minutes against 17.5 on average. On the longest tasks they solved more.

Other products did not all lose by it. On the same 100 normal tasks, Codex solved 71 either way, and Kimi Code solved 59 with several agents against 77 with one.

The table shows one product's way of using many agents. The study did not test a builder and a checker.

## The crew

For a small task, [`crew`](/nihalism/commands/crew/) does the work in your session and starts nobody. A larger one starts the builder and the checker, for at most two rounds. The member files set no model, so by default [they use your conversation's model](https://code.claude.com/docs/en/sub-agents).

In a [test](/nihalism/proof/smaller-tests/) with Claude Sonnet 5.6, setting up a crew and giving it two tasks cost $0.99 and took 5 minutes 24 seconds (the median of 10 runs). Plain Claude did the same two tasks for $0.19 in 38 seconds, but forgot what it had been told in the first one.

To see what yours uses:

```text
/nihalism:crew review
```

It lists how often each member worked and how many tokens it read and wrote, from the records on your computer.
