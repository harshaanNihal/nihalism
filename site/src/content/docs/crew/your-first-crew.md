---
title: Your first crew
description: Start a builder and a checker for your project, give them a task, and see what they wrote down.
---

A crew is two agents that belong to one project: a **builder** and a **checker**. They keep notes, so the second task doesn't start from nothing. This page starts one and uses it once.

You need the [plugin installed](/nihalism/start/install/) and a project with some code and a git history. A task that one agent finishes in one go needs no crew.

## Start it

1. Open Claude Code in your project and type:

   ```text
   /nihalism:crew
   ```

   It reads the code, the tests and `git log`. It looks for what keeps going wrong and for what the code doesn't say.

2. It proposes the two members and says why. Read them. They should name your test command and at least one thing that is true only of your project. If they could belong to any project, ask it to look again.

3. Say yes. Claude Code may ask once more, because `.claude/` is a [protected folder](https://code.claude.com/docs/en/permission-modes).

4. Start a new session. The members can work from there on.

Your project now has three new files:

| Path | What it is |
| --- | --- |
| `CREW.md` | Who is here, what all must know |
| `.claude/agents/builder.md` | The builder |
| `.claude/agents/checker.md` | The checker |

## Give it a task

The example is from our test project, a small library's list of loans. Use a task of your own.

```text
/nihalism:crew people may extend a loan once, by another 21 days
```

One of two things happens.

**The task is small.** Your session does it and starts nobody. It should say so.

**The task is not small.** The builder gets your request word for word. When it is done, the checker gets the same request and the changed files, without the builder's opinion of them. It runs the change. What it finds goes back to the builder, for at most two rounds. After that you get the result and a list of what is still wrong.

You don't have to type the command every time. Claude Code reads what each member is for and can start them on its own. In 4 test runs where nobody typed the command in the second session, the members were started in all 4, and none repeated the mistake the crew had been warned about. The warning had been written down in a session that did use the command. Whether a new one gets written down without it was not tested.

## See what was written down

Open `CREW.md`. This is a real entry, from a test run where the request had mentioned a tablet:

```text
## What everybody must know
- 2026-12-27: add no keys to `shelf.json`. The tablet at the desk reads
  the same file and crashes on keys it doesn't know. Work out anything new
  (such as days late) when it is shown. (From the user.)
```

A fact or a decision that the code doesn't show belongs there. What a member learned about its own work goes into its notes, in `.claude/agent-memory/<name>/`. In the same run the checker noted how it had found a fault that all the tests had missed.

Most tasks teach nothing new. Then nothing is written, which is correct.

## Keep it honest

- **Commit the files.** Then a colleague who clones the project gets the crew and its notes. Read the notes first, as you would any change.
- **Correct `CREW.md` yourself** when something in it stops being true. It is your page.
- **Keep Claude Code's automatic memory on.** Without it the members' own notes are neither read nor written.
- **The checker can edit files.** A member with notes always can. It is told not to fix what it checks, which is a rule and not a lock.

Next: [hire and let go](/nihalism/crew/hire-and-let-go/).
