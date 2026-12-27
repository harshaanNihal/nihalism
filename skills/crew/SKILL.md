---
name: crew
description: A small lasting team for this project. A builder and a checker who remember what they learned, and nobody else until somebody is missed.
argument-hint: "[a task, or: hire, review]"
disable-model-invocation: true
---

# Keep a crew

A crew is two agents that belong to this project: a **builder** and a **checker**. Each is one of Claude Code's own agent files and keeps notes. `CREW.md` holds what all of them must know. No `CREW.md` yet? Start. Otherwise the words after the command decide.

## Start

1. Read the code, its tests and `git log`. Note what keeps going wrong, and what the code doesn't tell you.
2. Write `builder.md`, `checker.md` and `CREW.md` from `references/members.md`, for this project.
3. Show who you propose and why. After the user's yes, save the members in `.claude/agents/`.
4. Say that they can work from the next session on, and stop.

## A task

1. **Read `CREW.md` first.**
2. **Small?** If one agent can finish it and a test or a look settles it, do it yourself. Start nobody, and say so.
3. **Build.** Give the builder the request word for word and the finish line.
4. **Check.** Give the checker the request word for word and the changed files, not the builder's opinion. Send what it finds back to the builder.
5. **Write down what would be lost,** also when nobody was started. A fact or a decision that the code doesn't show goes into `CREW.md`, with the date and the reason. A trick of the trade goes into the notes of the member who learned it. Often that is nothing.

**Stop rule:** 2 rounds of building and checking. Then show what is still wrong.

## Hire

1. Name the problem and where it was seen: a commit, an issue, a run.
2. **First time?** Write it into the notes of the member who should have caught it. Hire nobody.
3. **It came back after that,** or the work needs something neither can do: write one more member the same way, with the reason in `CREW.md`.
4. **Nothing to point at?** Say no, and what would change your mind. The user can still decide otherwise.

## Review

1. Run `node "${CLAUDE_SKILL_DIR}/scripts/timesheet.mjs"` from the project's folder.
2. For each member, say keep or let go, with the numbers. Without records, say that you can't tell.
3. After the user's yes: move the notes worth keeping to `CREW.md`, delete the agent file, and write down who left and why.

**Proof:** who worked, what the checker ran and what came out, and the lines that were written down.
