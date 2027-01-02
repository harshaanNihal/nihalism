---
name: pick
description: "How to work in an agent pattern, and which one a task needs, if any. Read this first, before any other step, whenever the user asks to work with an agent pattern by name, even one you know well: prompt chaining, routing, parallelization, tool use, ReAct, plan and execute, orchestrator and workers, handoff, evaluator-optimizer, reflection, best of N, RAG, memory, guardrails, human in the loop, retry, a crew, interview first. Also for how to set up an agent or a multi-agent job, and whether more agents would help. Not for ordinary code that shares a word with one, such as an app's routes, a memory leak or a retry in a function."
argument-hint: "[the task, or a pattern's name]"
---

# Pick a pattern

The default answer is **none**: one agent, a few tools, and a test that says when it is done. Every pattern costs time and tokens, so a pattern has to earn its place with a symptom you can point at.

**The user already named a pattern?** Read its file, `${CLAUDE_SKILL_DIR}/../<command>/SKILL.md`, and follow it. A path inside that file starts from that file's own folder, such as `${CLAUDE_SKILL_DIR}/../<command>/references/your-app.md`. The commands are in the table; reflection is a part of `evaluator-optimizer`. Refused when you open the file? Start your answer with that, and with the command that works without it, `/nihalism:<command>`.

## Otherwise, choose

1. **Say the task and its finish line,** one sentence each. If nobody can say what done looks like, settle that first: with `interview`, when the user knows and the request doesn't say.
2. **Stop at the first yes:**
   - The steps are known and need no judgement → plain code, no model.
   - One agent with tools and a test can do it → **none**.
   - There is a symptom from the table, seen in a real run or certain from the task → that pattern.
3. **Answer in this form:** the pick, the symptom that earns it, what it costs, and what would make you drop it. Name a second pattern only when a second symptom is there. "It might help" is not a symptom.
4. **Then act on what was asked.** For advice, stop there: this page is enough, so leave the pattern's file closed. For work, read the pattern's file and follow it, or do the job plainly when the pick is none. If the user asked for several agents and the pick is none, ask first. A `crew` is for the whole project and not for one job: propose it, and do the job at hand without waiting for it.

| Symptom | Command |
|---|---|
| It builds the wrong thing, and builds it well | `interview` |
| Known steps, but one prompt skips or blends them | `prompt-chaining` |
| Different kinds of request get the same treatment | `routing` |
| Independent checks wait for each other | `parallelization` |
| The agent states things it could have looked up | `tool-use` |
| Nobody knows the cause, and each step depends on what the last one showed | `react-loop` |
| It loses track on a long job | `plan-and-execute` |
| Many parts, not known until you look, and none waits for another | `orchestrator-workers` |
| Someone better placed must take over the conversation | `handoff` |
| "Fixed" keeps turning out not to be fixed | `evaluator-optimizer` |
| The first answer that passes isn't good enough | `best-of-n` |
| It uses an API that is old or doesn't exist | `rag` |
| It makes the same mistake again next session | `memory` |
| Session after session, this project's rules are forgotten and faults slip through | `crew` |
| Something must never happen | `guardrails` |
| The next step can't be undone | `human-in-the-loop` |
| A step fails now and then, for a reason outside your code | `retry-and-recovery` |

**Cost:** Anthropic measured about 4 times the tokens of a chat for one agent, and about 15 times for a multi-agent system. In [one study](https://arxiv.org/abs/2610.10263), Claude Code with parallel agents solved 59 of 100 normal coding tasks against 83 for one agent, at twice the tokens. On 254 long tasks it solved 63 against 81, although it won on the 28 longest, 6 against 2. Each task ran once. `parallelization`, `orchestrator-workers`, `best-of-n` and `crew` are the ones that multiply agents, so ask the most of them.

Where the patterns come from, with timestamps: `references/video.md`.
