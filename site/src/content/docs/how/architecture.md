---
title: Architecture
description: What is in the plugin, what is loaded and when, what a command does, and where the crew's files live.
---

The plugin is a set of text files and one script. It has 17 skills. A [skill](https://code.claude.com/docs/en/skills) is a `SKILL.md` file of instructions that becomes a command. The plugin ships no agents, hooks, MCP servers or language servers.

## What is in the plugin

```text
.claude-plugin/
  plugin.json             name, version, description
  marketplace.json        lets Claude Code install it from GitHub
skills/
  pick/
    SKILL.md              the guide
    references/video.md   where the patterns come from
  crew/
    SKILL.md              the crew command
    references/members.md templates for the members and CREW.md
    scripts/timesheet.mjs who worked, and how much
  <pattern>/              15 folders, one for each pattern
    SKILL.md              the command
    references/your-app.md notes for building it into your app
```

The repository also holds the tests, an example and the exam report. See [files](/nihalism/reference/files/).

## What is loaded, and when

| File or part | When Claude gets it |
| --- | --- |
| The description of `pick` | In every session |
| `skills/pick/SKILL.md` | When you type `/nihalism:pick`, or when you ask about an agent pattern and Claude opens the guide |
| A command's `SKILL.md` | When you type the command, or when `pick` reads it |
| `references/your-app.md` | When the pattern is being built into your app's code |
| `references/video.md` | When the source of the patterns matters |
| `references/members.md` | When `crew` writes a member |
| `scripts/timesheet.mjs` | `crew review` runs it, and Claude reads what it prints |

The other sixteen are marked `disable-model-invocation: true`. Only you can start them, and [their descriptions stay out of context](https://code.claude.com/docs/en/skills).

## From a command to the proof

This is the order a command sets out:

1. You type `/nihalism:<name>` and your task. Claude Code loads that command's `SKILL.md` into the conversation.
2. For a pattern, Claude checks its "Skip it when" line. If that fits, `parallelization`, `orchestrator-workers` and `best-of-n` ask you first. The other twelve do the plain version and say why.
3. Claude runs the steps.
4. It stops at the number in the stop rule, if not before.
5. It shows the proof the command asks for.

`pick` works differently. It states the task and its finish line, chooses, and answers. For work, it then reads the chosen command's file and follows it, or does the job with no pattern.

<!-- diagram: Boxes: "You type /nihalism:pick and a task", "pick: task and finish line", "plain code, no model", "no pattern: one agent does the job", "pick reads the pattern's SKILL.md", "You type /nihalism:<pattern> and a task", "Does a skip line fit?", "Ask first, or do the plain version and say why", "Run the steps", "Check passes or stop rule is reached", "Show the proof". Arrows: "You type /nihalism:pick and a task" -> "pick: task and finish line"; "pick: task and finish line" -> "plain code, no model" (label: steps known); "pick: task and finish line" -> "no pattern: one agent does the job" (label: one agent and a test are enough); "pick: task and finish line" -> "pick reads the pattern's SKILL.md" (label: a symptom); "pick reads the pattern's SKILL.md" -> "Does a skip line fit?"; "You type /nihalism:<pattern> and a task" -> "Does a skip line fit?"; "Does a skip line fit?" -> "Ask first, or do the plain version and say why" (label: yes); "Does a skip line fit?" -> "Run the steps" (label: no); "Run the steps" -> "Check passes or stop rule is reached"; "Check passes or stop rule is reached" -> "Show the proof". -->

## Where the crew's files live

[`crew`](/nihalism/commands/crew/) writes into your project, not into the plugin. It shows who it proposes and waits for your yes before it saves a member. A task small enough for one agent is done in your session, and no member is started.

| File | Who writes it | Who reads it |
| --- | --- | --- |
| `CREW.md`, in the project's main folder | `crew`, in your session | Your session, the builder and the checker |
| `.claude/agents/builder.md` | `crew`, after your yes | Claude Code, to define the builder |
| `.claude/agents/checker.md` | `crew`, after your yes | Claude Code, to define the checker |
| `.claude/agent-memory/<name>/` | That member | That member, and `crew review` when the member leaves |

Claude Code doesn't load `CREW.md` on its own. It is read because the command and both member files say to read it.

The members are [subagents](https://code.claude.com/docs/en/sub-agents) with `memory: project`. Each starts without your conversation. The builder gets your request word for word and the finish line. The checker gets your request and the changed files, but not the builder's opinion. Its findings go back to the builder through your session, for at most two rounds.

`crew review` also reads the records Claude Code keeps on your computer, under `~/.claude/projects/`, to count each member's runs and tokens.

<!-- diagram: Boxes: "Your session", "builder (subagent)", "checker (subagent)", "CREW.md", ".claude/agents/builder.md", ".claude/agents/checker.md", ".claude/agent-memory/builder/", ".claude/agent-memory/checker/". Arrows: ".claude/agents/builder.md" -> "builder (subagent)" (label: defines); ".claude/agents/checker.md" -> "checker (subagent)" (label: defines); "Your session" <-> "CREW.md" (label: reads and writes); "Your session" -> "builder (subagent)" (label: request and finish line); "builder (subagent)" -> "Your session" (label: what changed); "Your session" -> "checker (subagent)" (label: request and changed files); "checker (subagent)" -> "Your session" (label: faults found); "CREW.md" -> "builder (subagent)" (label: read first); "CREW.md" -> "checker (subagent)" (label: read first); "builder (subagent)" <-> ".claude/agent-memory/builder/" (label: its notes); "checker (subagent)" <-> ".claude/agent-memory/checker/" (label: its notes). -->
