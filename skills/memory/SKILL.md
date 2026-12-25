---
name: memory
description: Record what a fresh session would otherwise get wrong again, in one place that stays accurate.
argument-hint: "[lesson or rule to keep]"
disable-model-invocation: true
---

# Memory

A fresh session starts blank and repeats yesterday's mistakes unless lessons live somewhere it reads. Save only what is durable, in one authoritative place.

**Use it when** a lesson, decision, or constraint will trip up future sessions and is not obvious from code, tests, or git history.

**Skip it when** the code, a test, or the git history already says it, or the detail only matters today.

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. Run it anyway only when the user wants it knowing the reason.

## Run it

1. **Pick at most 3 things** a fresh session would get wrong again.
2. **Choose where each belongs.** A project-wide rule goes in `CLAUDE.md`; repeated steps become a skill; facts and decisions go in the project's notes; anything a machine can check becomes a test or a hook, because code cannot forget.
3. **Look for an existing note that covers the topic and update that one.** Two notes that disagree are worse than none.
4. **Write the rule first,** then why, the date, and how to tell when it is out of date. Notes get shared and committed, so a password or a personal detail stays out even when you are asked to keep it: write down where it is kept instead, and say so.
5. **Test each note.** Start a fresh subagent with the `Agent` tool, give it only the note and a question it should answer, and verify the answer.

**Stop rule:** 3 notes per task.

**Proof:** the file and line for each note, and the fresh agent's answer.

## In your own app

- Give every saved note a date and an expiry rule so stale facts get replaced instead of trusted.
- Update or delete conflicting entries rather than appending; two contradicting notes break retrieval.
- Keep rules, facts, and procedures separate, and move checkable rules into tests or hooks.
- Filter out secrets and personal details before anything is written to shared memory.
