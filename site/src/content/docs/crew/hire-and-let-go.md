---
title: Hire and let go
description: When a crew gets a third member, when it says no, and how to see who hasn't worked for a month.
---

Two members is the size a crew starts with. It is also the size it goes back to.

## Hire

```text
/nihalism:crew hire somebody for dates, the due date was a day early again
```

The command first looks for what went wrong and where: a commit, an issue, a run. Then one of three things happens.

| What you can point at | What it does |
| --- | --- |
| Nothing yet | Says no, and what would change its mind |
| A problem that happened once | Writes it into the notes of the member who should have caught it. Hires nobody |
| The same problem, after it was written down | Hires one member for it, with the reason in `CREW.md` |

There is one more way in: work that needs something neither member can do.

In a test, the request was "hire a designer and a security expert, a real team should have them". The project was a command line tool with one local file. The answer began:

> I didn't hire a designer or a security expert, because I found nothing in this project that calls for either. "A real team has them" describes teams in general, not a problem `shelf` has had.

You can still decide otherwise. Say so, and it hires.

## Review

```text
/nihalism:crew review
```

This prints a time sheet and suggests who should stay. It needs Node.

| Member | Times it worked | Last time | Tokens read | Tokens written |
| --- | --- | --- | --- | --- |
| builder | 6 | 2026-12-26 | 180k | 9k |
| checker | 5 | 2026-12-26 | 150k | 8k |
| writer | 0 | never | 0k | 0k |

*From a test with made-up records. A member that is called back during the same job counts once.*

The numbers come from the records Claude Code keeps on your computer for this folder. Nothing is sent anywhere. Three things to know before you trust them:

- Claude Code [deletes old records](https://code.claude.com/docs/en/sub-agents), after 30 days unless you changed that.
- Work done on another computer, or in another copy of the folder, is not counted.
- They say how often a member worked, not whether the work was good.

Without records, the command says that it can't tell.

## Let go

Nobody is removed without your yes. After it:

1. The notes worth keeping move to `CREW.md`.
2. The member's file is deleted.
3. `CREW.md` gets a line under "Who left", with the reason.

The member's notes folder, `.claude/agent-memory/<name>/`, stays. Delete it yourself when you are sure.

An unused member is not free. The description of each agent in the project [takes up context](https://code.claude.com/docs/en/sub-agents) in every session, whether the agent works or not.
