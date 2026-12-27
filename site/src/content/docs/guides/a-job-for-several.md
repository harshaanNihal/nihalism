---
title: A job for several agents
description: When several agents earn their cost, how to split the work, what it costs and when to stop.
---

Most coding jobs fit [one agent](/nihalism/guides/a-job-for-one-agent/). Three patterns multiply agents, so ask the most of them: `parallelization`, `orchestrator-workers` and `best-of-n`.

## Which of the three

| | [`parallelization`](/nihalism/commands/parallelization/) | [`orchestrator-workers`](/nihalism/commands/orchestrator-workers/) | [`best-of-n`](/nihalism/commands/best-of-n/) |
|---|---|---|---|
| Use it when | Parts need not wait for each other, or one opinion isn't enough | The job is too big for one context, and the parts aren't known yet | Quality, design or edge cases matter, and the first pass isn't enough |
| Skip it when | One part needs another's result, two write the same file, or one agent is quick and one opinion is enough | You can list the parts, or it all fits in one context | The first pass is good enough, or only one answer makes sense |
| Each agent gets | One part | A part with its own files or question | The whole job, from its own angle |
| Agents | 2 to 5 | At most 4 at once | 3, at most 5 |
| Rounds | 1 | 2 | 1 |
| Proof | Each finding: who found it, kept or dropped, why | Each worker: what it owned and returned, how that was checked, and a check of the whole | The judging rule, and each attempt's angle, tests and rank |

Type one of these, with your job in place of the brackets:

```text
/nihalism:parallelization [what to split]
/nihalism:orchestrator-workers [the big job]
/nihalism:best-of-n [what to build or fix]
```

<!-- diagram: Three small drawings side by side. Drawing 1, "parallelization": box "first agent" with arrows to boxes "part 1", "part 2" and "part 3"; an arrow from each part to box "check every finding"; an arrow from "check every finding" to box "report". Drawing 2, "orchestrator-workers": box "look first" with an arrow to box "split"; arrows from "split" to boxes "worker 1" and "worker 2"; an arrow from each worker to box "join and run the whole check"; a dashed arrow from "join and run the whole check" back to "split", labelled "new parts, one more round". Drawing 3, "best-of-n": box "judging rule" with arrows to boxes "attempt 1", "attempt 2" and "attempt 3", each marked "own copy"; an arrow from each attempt to box "same tests on all"; an arrow from "same tests on all" to box "rank the survivors"; an arrow from "rank the survivors" to box "winner". -->

## Split the work so it doesn't collide

- Ask of each part: could someone do it who never hears from the others? If not, merge those parts.
- In the first two patterns, give every file one owner. No two agents write the same file.
- Write each brief so it stands alone: the goal, what is known, what the agent owns, what to leave alone and how to check the work. "Nothing to change" is a good answer, so say that too.
- For `best-of-n`, set the judging rule before any attempt exists, and name three different angles. Three copies of one brief give three copies of one idea.

Workers with their own files can share one folder. The attempts of a `best-of-n` change the same files, so each gets a git worktree. A worktree needs git. By default it starts from the remote's default branch, without your unpushed or uncommitted work. The setting `worktree.baseRef` set to `head` changes where it starts. If the job depends on work the worktree lacks, or there is no git, copy the folder instead.

When they come back, the first agent opens the code or the source behind each finding before it reports it. Two agents agreeing is not evidence, because they share the same blind spots. Joined parts get the whole check again, because parts that pass alone can fail together.

## What it costs

[Anthropic measured](https://www.anthropic.com/engineering/multi-agent-research-system) about 4 times the tokens of a chat for one agent, and about 15 times for a multi-agent system.

In [one study](https://arxiv.org/abs/2610.10263), Claude Code with parallel agents solved 59 of 100 normal coding tasks against 83 for one agent, at twice the tokens. On 254 long tasks it solved 63 against 81, although it won on the 28 longest, 6 against 2. Each task ran once.

More in [what it costs](/nihalism/how/what-it-costs/).

## When to stop

The rounds in the table are the limit. After two rounds of workers, the first agent does what is still open itself, or reports it as open. If all attempts of a `best-of-n` fail, the brief or the check is wrong, and more attempts will not repair it.

The best time to stop is before the start. In all three, when a skip line fits, the command asks before it starts any agent. If nobody can answer, it does the plain version and says so.

:::note
This is an instruction, not a lock. In [test runs](https://github.com/harshaanNihal/nihalism/blob/main/docs/exam-2026-12-26.md) of the final wording, the tiny job for `best-of-n` still started agents in 1 of 4.
:::
