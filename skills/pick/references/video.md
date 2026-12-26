# Where the patterns come from

- **Video:** [15 AI Agent Patterns (And Which Ones You Actually Need)](https://www.youtube.com/watch?v=2JahoOOwHrQ), ArjanCodes, 25 December 2026, 11:13. The set of fifteen, the running example (a web shop that charges twice) and the conclusion are his. The words in these skills are not.
- **Article:** [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), Anthropic, 19 December 2024. Source of chaining, routing, parallelization, orchestrator and workers, evaluator-optimizer, and the split between workflows and agents.
- **Article:** [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), Anthropic, 13 June 2025. Source of the token figures.
- **Docs:** [Idempotent requests](https://docs.stripe.com/api/idempotent_requests), Stripe. Read 26 December 2026.

## The fifteen, in the video's order

| Time | Pattern | Command |
|---|---|---|
| 0:56 | Prompt chaining | `prompt-chaining` |
| 1:44 | Routing | `routing` |
| 2:16 | Parallelization | `parallelization` |
| 3:04 | Tool use | `tool-use` |
| 3:24 | ReAct | `react-loop` |
| 3:44 | Plan and execute | `plan-and-execute` |
| 4:14 | Orchestrator and workers | `orchestrator-workers` |
| 4:40 | Handoff | `handoff` |
| 5:24 | Evaluator-optimizer | `evaluator-optimizer` |
| 5:48 | Reflection, shown as its cheaper variant | part of `evaluator-optimizer` |
| 6:28 | Best of N | `best-of-n` |
| 7:12 | RAG | `rag` |
| 7:44 | Memory | `memory` |
| 8:24 | Guardrails | `guardrails` |
| 8:46 | Human in the loop | `human-in-the-loop` |
| 9:12 | Retry and recovery | `retry-and-recovery` |
| 9:40 | Which ones you need: start simple, and use code when you know the steps | `pick` |

The list follows the closing picture at 9:46, which shows fifteen tiles. The numbers on the slides before it don't quite add up: two patterns carry number 14, one slide carries both 6 and 7, and tool use shares number 4 with ReAct.

## Where these skills differ from the video

- **The cost of many agents.** The video says a multi-agent setup often costs about 15 times a plain agent. Anthropic's figure is about 15 times a **chat**, with a single agent at about 4 times. Divided out, that is nearer 4 times one agent.
- **Skip lines, stop rules and proof** are added here. The video explains what each pattern is. A command also has to know when to refuse, when to stop and what to show.
- **An unknown result counts as unsafe.** The video says to retry only what is safe to retry. The step of looking up what happened after a timeout is added here.
- **No voting.** Anthropic's article gives parallelization a second form: ask the same question several times and vote. It is left out here since 1.1.0, because agents that agree share the same blind spots. Asking for several opinions still works, and each finding is then checked.
