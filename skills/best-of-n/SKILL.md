---
name: best-of-n
description: Run several independent attempts with different angles, test all of them, and keep the best by a rule set upfront.
argument-hint: "[what to build or fix]"
disable-model-invocation: true
---

# Best of N

One attempt settles on the first idea that works. A few independent ones, compared by one rule, show whether that idea was any good.

**Use it when** quality, design, or edge-case safety matters and the first passing answer is not good enough.

**Skip it when** the first answer that passes the test is good enough, or there is only one sensible answer, such as a typo or a one-line fix (just do it once).

If a skip line fits, ask before you start any agent or change anything, even though the request names this pattern: one question, with the reason, and the plain version as your advice. If the session says nobody can answer, do the plain version and start the final answer with one sentence saying you left the pattern out and why.

## Run it

1. **Set the judging rule before any attempt exists.** State the tests or checks that must pass first, then at most 3 tie-breakers in order, such as fewest lines changed or no new dependency.
2. **Pick 3 distinct angles by name.** Three copies of one brief produce three copies of one idea. Give each attempt the same goal and a different approach, for example "smallest change", "new data structure" and "delete the feature that causes it".
3. **Run all 3 at once in isolation.** Start them in one message using the `Agent` tool with `isolation: "worktree"` so none sees the others. Such a worktree starts from the remote's default branch (unless the setting `worktree.baseRef` is `head`), without your unpushed or uncommitted work. When the job depends on that work, or there is no git, give each attempt its own copy of the folder instead.
4. **Test all attempts yourself.** Run the same checks on every worktree and drop every attempt that fails.
5. **Rank the survivors with your rule.** Bring the winner over as a diff, so nothing already changed in the main folder is overwritten. You may bring one clean idea from a loser into the winner, then run the tests again. Remove the worktrees for the losers.

**Stop rule:** 3 attempts, 5 at most, one round. If all fail, the brief or the check is wrong, and more attempts will not repair it.

**Proof:** the judging rule, and a table showing each attempt, its angle, test results, ranking, and whether it was kept or dropped and why.

## In your own app

- Run the pass/fail gate before ranking. A clean design that fails a check is still out.
- Give each attempt a distinct approach or seed; identical prompts cluster on the same answer.
- Rank with code metrics first, then a short ordered rubric.
