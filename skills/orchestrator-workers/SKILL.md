---
name: orchestrator-workers
description: One agent splits the job, workers each take a part with a small context, and the first one joins and checks the result.
argument-hint: "[the big job]"
disable-model-invocation: true
---

# Orchestrator and workers

One agent splits the work, others each do a part in a small context, and the first puts it together. That costs tokens: Anthropic measured about 15 times a chat for multi-agent systems, against about 4 for one agent.

**Use it when** the job is too big for one context, and you can't list the parts until you have looked.

**Skip it when** you can already list the parts (`parallelization`), or it all fits in one context (do it yourself). That is most coding jobs, and always a change to one file.

If a skip line fits, ask before you start any agent or change anything, even though the request names this pattern: one question, with the reason, and the plain version as your advice. If the session says nobody can answer, do the plain version and start the final answer with one sentence saying you left the pattern out and why.

## Run it

1. **Look first,** just enough to split the work.
2. **Split by what can be owned.** Each worker gets its own files or its own question, and no two write the same file. Then they can share this folder. `isolation: "worktree"` keeps them further apart, but it needs git and starts from the remote's default branch, without your unpushed or uncommitted work.
3. **Write each brief so it stands alone:** the goal, what is already known, what the worker owns, what to leave alone, how it checks its own work, that "nothing to change" is a good answer, and a reply of at most 200 words. Start at most 4 at once, in one message.
4. **Read what comes back,** and open the source for any claim the result rests on. New parts that turned up go into a second round.
5. **Join the parts and run the whole check yourself.** Changes made in a worktree are not in your folder until you bring them over. Parts that pass alone can fail together.

**Stop rule:** 2 rounds of workers. What is still open after that, do yourself or report as open.

**Proof:** a table of worker, what it owned, what it returned and how you checked it, plus the result of the check on the whole.

## In your own app

- Have workers return data in a fixed shape, so joining them takes no guessing.
- Give each worker only the tools its part needs.
- Put the limits on workers, rounds and tokens in code, not in the prompt.
- Log every brief. When a worker goes wrong, read its brief first.
- Expect a worker to fail, and be able to run that one part again (see `retry-and-recovery`).
