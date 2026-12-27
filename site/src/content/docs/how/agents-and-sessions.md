---
title: Agents and sessions
description: What a session, a context window, an agent, a subagent and a team can see and remember.
---

Five words that differ mainly in who can see what, and for how long.

## Session

A [session](https://code.claude.com/docs/en/sessions) is one conversation with Claude Code, tied to a project folder and saved on your computer. You can resume it later.

A new session starts fresh. What [carries over](https://code.claude.com/docs/en/memory) is what was written down: your `CLAUDE.md` files, the notes Claude saves for itself (auto memory), and the files in your project.

## Context

The [context window](https://code.claude.com/docs/en/context-window) is everything Claude knows about the session right now: your instructions, the files it read, its own answers. It has a size. Near the limit, Claude Code replaces the conversation with a summary. A summary keeps less than the original.

## Agent

An agent is a model that uses tools in a loop: it reads, runs something, looks at the result and goes on. The one you talk to in Claude Code is an agent.

## Subagent

A [subagent](https://code.claude.com/docs/en/sub-agents) is another agent that the first one starts for a side task. It works in its own context window and hands back a result.

It does not see your conversation or the files your session already read. It gets:

- its own instructions,
- the task message that Claude writes for it,
- your `CLAUDE.md` files,
- a snapshot of the git status, in a git project.

Some built-in subagents get less. A [fork](https://code.claude.com/docs/en/sub-agents) is the exception in the other direction: it inherits the whole conversation.

Each new start is a new one. It remembers earlier work only if its file gives it a memory folder, or if Claude resumes that same subagent within the session.

## Team

This word is used for two different things.

[Agent teams](https://code.claude.com/docs/en/agent-teams) are a Claude Code feature. Several sessions work together: one leads, the others message each other and can share a task list. A teammate does not get the lead's conversation. The feature is experimental and off by default.

A nihalism [crew](/nihalism/crew/your-first-crew/) is not an agent team. It is two subagent files, a builder and a checker, and a shared page called `CREW.md`. Your session starts them and passes messages between them.

## Side by side

| Who | Sees your conversation | What the next one can use |
| --- | --- | --- |
| Your session | yes | written files and notes, and the conversation if you resume it |
| Subagent | no | nothing, unless it has memory |
| Crew member | no | its notes, and `CREW.md` |
| Teammate in an agent team | no | what it wrote to files |

:::note
Subagent memory is part of auto memory. If you turn [auto memory](https://code.claude.com/docs/en/memory) off, a crew member's notes are neither read nor written.
:::

A member's notes are in `.claude/agent-memory/<name>/`. At the start it gets the first 200 lines or 25KB of the file `MEMORY.md` there, whichever comes first.

Why it matters: whatever a subagent needs has to be in one of the places it can see. If you only said it in the chat, it has to be passed on. That is why `crew` hands the builder your request word for word.
