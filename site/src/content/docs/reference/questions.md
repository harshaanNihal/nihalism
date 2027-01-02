---
title: Questions
description: Commands that don't show up, members that forget, what gets sent where, and other short answers.
---

## Installing

### A command doesn't show up

Run `claude plugin list` and check that `nihalism@nihalism` is enabled. If you installed it during this session, [run `/reload-plugins`](https://code.claude.com/docs/en/plugins/troubleshooting) or start a new session.

### `crew` is missing, but the other commands are there

Your copy may be older than the crew. [Update the plugin](/nihalism/start/install/) and start a new session.

## Using it

### Claude never starts a pattern on its own

That is intended: only `pick` can be opened by Claude, and the other seventeen commands run when you type them. You can also ask in plain words, such as "use best of N on this", and the guide opens the right file.

### The guide keeps saying none

That is its default. Tell it what you have seen go wrong, in a real run.

### A command did not do what its name says

One of its "Skip it when" lines probably fit, and it should have told you which. Say that you want the pattern anyway, knowing the reason.

### Does it give better answers?

Not measurably, in an [exam of 80 jobs](/nihalism/proof/exam/) on five of the patterns.

## The crew

### A new member can't be found

Claude Code [picks up a new agent file](https://code.claude.com/docs/en/sub-agents) within seconds. If it is still missing, check that its file is in `.claude/agents/`, starts with `---` on the first line and has a `name` and a `description`. If the file is right, start a new session. [`claude plugin validate .claude/agents`](https://code.claude.com/docs/en/sub-agents) finds front matter that can't be read.

### A member forgot everything

Check that `.claude/agent-memory/<name>/` is there; it is missing in a fresh copy of the project if nobody committed it. Check that [auto memory](https://code.claude.com/docs/en/memory) is on, because without it notes are neither read nor written.

### The crew did the job and started nobody

The task was small enough for one agent, and a test or a look could settle it. That is what it is told to do.

### How do I add a third member?

Run `/nihalism:crew hire` with the problem and where you saw it. The first time it is written into an existing member's notes; a new member comes when it happens again, or when neither can do the work.

### Do I need a crew to use the other patterns?

No. Each pattern is its own command, and `crew` is one of them.

## Your code and your data

### Does it send anything anywhere?

The plugin has no hooks, no background processes and no network calls, and its one script only reads records on your computer. Claude Code itself still talks to the model as usual.

### Does it work with agents other than Claude Code?

It is built and tested as a Claude Code plugin. The skills are plain Markdown, but they name Claude Code's tools and files, and nothing in the repository tries them anywhere else.

### Will it change my code without asking?

A command you give a job to can edit your files, as far as your [permission mode](https://code.claude.com/docs/en/permission-modes) allows. If you want advice only, ask `pick` and say so.

## Does anything track me?

This website counts visits and a few clicks, such as copying the install lines, without cookies and without keeping anything in your browser. The counting is done by PostHog, in the EU. If your browser asks not to be tracked, nothing is counted. That is the website only: the plugin sends none of this.
