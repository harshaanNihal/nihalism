---
title: Files
description: Every file and folder of the plugin and of a project with a crew, who writes it and whether to commit it.
---

## The plugin

If you only use the plugin, you don't write or commit any of these. They arrive with it and change when you [update](/nihalism/start/install/).

| Path | What it is |
| --- | --- |
| `.claude-plugin/plugin.json` | Name, version and description |
| `.claude-plugin/marketplace.json` | The list that Claude Code installs from |
| `skills/pick/SKILL.md` | The guide |
| `skills/pick/references/video.md` | Where the patterns come from |
| `skills/crew/SKILL.md` | The crew command |
| `skills/crew/references/members.md` | Templates for the builder, the checker and `CREW.md` |
| `skills/crew/scripts/timesheet.mjs` | Counts who worked, for `crew review` |
| `skills/<pattern>/SKILL.md` | One command, in each of 16 folders |
| `skills/<pattern>/references/your-app.md` | Notes for building that pattern into your app |

## The rest of the repository

| Path | What it is |
| --- | --- |
| `evals/` | The test cases. Results of your runs go to `evals/results/`, which git ignores |
| `examples/double-charge/` | The small shop with the bug |
| `tools/check-repo.mjs` | Checks the shape of the manifests and skills |
| `tests/pick-refused.mjs` | What the guide says when it may not open a pattern's file |
| `tests/crew/` | The crew's tests: does it remember, and does it keep its own rules |
| `docs/exam-2026-12-26.md` | The exam report |
| `docs/images/` | The README's banner, drawn by `site/scripts/pictures.mjs`, and its recording |
| `site/` | This website |
| `.github/workflows/ci.yml`, `site.yml` | Run the checks on GitHub, and build and publish this website |
| `.gitignore` | What git leaves out |
| `.github/ISSUE_TEMPLATE/` | The forms for reporting a wrong pick or a bug |
| `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md` | What changed, how to change it, how to report a security problem |
| `README.md`, `LICENSE` | Introduction, and the MIT license |

## Your project, with a crew

| Path | Who writes it | What it is | Commit it? |
| --- | --- | --- | --- |
| `CREW.md` | `crew`, and you | Who is on the crew, what everybody must know, who left | We advise yes |
| `.claude/agents/builder.md` | `crew`, after your yes | The builder's instructions | Yes |
| `.claude/agents/checker.md` | `crew`, after your yes | The checker's instructions | Yes |
| `.claude/agents/<name>.md` | `crew hire`, after your yes | Any member added later | Yes |
| `.claude/agent-memory/<name>/` | That member, and `crew` when it has a lesson for them | Its notes. `MEMORY.md` is read when it starts | Yes, after reading it |

Claude Code's docs recommend keeping [project subagents and their project memory](https://code.claude.com/docs/en/sub-agents) in version control. Notes are written by a model, so read them before you commit them, as you would any other change.

Claude Code treats `.claude/` as a [protected folder](https://code.claude.com/docs/en/permission-modes). Depending on your permission mode, it asks you before it writes a member there, or has its own check decide.

When `crew review` lets a member go, the notes worth keeping move to `CREW.md`, the agent file is deleted, and the reason is written down. The steps don't mention the member's notes folder, so check for it.

## Outside your project

Claude Code keeps records of subagent runs under `~/.claude/projects/`. `timesheet.mjs` reads them and sends nothing. Claude Code [deletes them](https://code.claude.com/docs/en/sub-agents) after 30 days unless you changed that.

## Files that commands may add

Some patterns write files as part of their work. `handoff` saves its note as a file. `plan-and-execute` may keep the plan in one. `memory` adds to `CLAUDE.md` or your notes. `guardrails` adds code or a hook. Each is a change in your project, so review it like one.
