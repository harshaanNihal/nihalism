---
title: Next to Squad
description: Where the crew's idea comes from, how it differs from Squad, and when Squad is the better choice.
---

The idea of a team that lives in your repository and remembers comes from [Squad](https://github.com/github/squad), by Brady Gaster and its contributors, under the MIT license. The crew is a much smaller take on it, written from scratch for Claude Code. No text or code is copied.

This page compares the two as they were on 27 December 2026: Squad 2.0.0 at commit [`4a90ca5`](https://github.com/github/squad/tree/4a90ca505f3f926d1386af7765a9306a867bf4eb), and nihalism 1.2.0. The facts about Squad come from its own docs. We have not measured the two against each other.

| Question | Squad | The crew |
| --- | --- | --- |
| Works with | GitHub Copilot, Claude Code, Cursor, Codex, Kiro, OpenCode, Antigravity | Claude Code only |
| Starts with | A proposed roster of [3 to 7 members](https://github.github.io/squad/docs/concepts/your-team/) | 2 members |
| Default way of working | [Eager parallelism](https://github.github.io/squad/docs/features/parallel-execution/): start everything that can run | One at a time, and nobody for a small task |
| A new member | Added when you ask or accept | Needs a problem you can point at |
| Shared memory | `.squad/`, with decisions, routing and a history for each agent | `CREW.md`, and Claude Code's own notes for each agent |
| Who decides the routing | A coordinator with written rules | Your session |
| Watches your issues | Yes, a member called Ralph | No |
| Live dashboard | [Yes](https://github.github.io/squad/docs/features/claude-code-plugin/) | No |
| Rejected work | The author is [locked out](https://github.github.io/squad/docs/features/reviewer-protocol/) and another member fixes it, or you decide | Goes back to the builder, for at most two rounds |
| Needs besides the client | The Squad command line tool, and Node 22.5 or later for the npm and plugin installs | Nothing. Node for `review` |
| Also a Claude Code plugin | Yes | Yes |

## When Squad is the better choice

- Several people work with different AI tools and want one team for all of them.
- You want agents that pick up issues from GitHub or GitLab.
- The work splits into parts that can really run side by side, such as a screen, an API and its tests.
- You want to watch the team while it works.

## When the crew is enough

- You use Claude Code and one task at a time.
- What you miss is not hands but memory: the same fact has to be explained every session.
- You want to read everything the team is made of. It is three short files.

## Moving between them

Both keep their team in plain files in your repository, so nothing is locked in. There is no import in either direction. The part worth carrying over is the list of facts and decisions: `.squad/decisions.md` on one side, `CREW.md` on the other.
