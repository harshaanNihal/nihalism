---
title: Install nihalism
description: Install the plugin, check that it worked, update it and remove it, with Claude Code alone.
---

An agent pattern is a way to set up work for an AI agent: in what order, with how many agents, and what gets checked. nihalism has fifteen, and each one is a command.

You need Claude Code. It downloads the plugin from GitHub with the git on your computer. One command needs something else later: `/nihalism:crew review` runs a small script with Node.

## Install

In your terminal:

```sh
claude plugin marketplace add harshaanNihal/nihalism
claude plugin install nihalism@nihalism
```

Or inside a Claude Code session:

```text
/plugin marketplace add harshaanNihal/nihalism
/plugin install nihalism@nihalism
```

The first line tells Claude Code where the plugin is listed. The second installs it. Then start a new session. In a session that is already open, you can run `/reload-plugins` instead.

## Check that it worked

In a session, type a slash and the plugin's name:

```text
/nihalism:
```

The menu shows the plugin's commands: `pick`, `crew` and the fifteen patterns. If it doesn't, ask your terminal what is installed:

```sh
claude plugin list
claude plugin details nihalism
```

The first should list `nihalism@nihalism` with a `Version`, a `Scope` and a `Status` line. The status should say enabled. The second lists what the plugin contains, and you should see 17 skills. A skill is what you run when you type one of these commands.

[Questions](/nihalism/reference/questions/) has the usual causes.

## Choose who gets it

The install above is for you, in every project. There are two other [scopes](https://code.claude.com/docs/en/plugins/install):

| Add this to the install command | Who gets the plugin |
| --- | --- |
| nothing | you, in every project |
| `--scope project` | everyone who works in this repository, once each of them has run both lines too |
| `--scope local` | you, in this repository only |

An install for you, or for one repository on your computer, does not reach [cloud sessions](https://code.claude.com/docs/en/plugins/install) of Claude Code. Those take plugins from your claude.ai account.

## Update

Claude Code [doesn't update third-party plugins on its own](https://code.claude.com/docs/en/plugins/install) unless you turn that on. In your terminal:

```sh
claude plugin marketplace update nihalism
claude plugin update nihalism@nihalism
```

Then start a new session. You get new text only when the plugin's [version number](https://code.claude.com/docs/en/plugins/manifest-reference) has changed.

## Remove

```sh
claude plugin uninstall nihalism@nihalism
claude plugin marketplace remove nihalism
```

:::note
If you made a crew, its files are in your project and stay there: `CREW.md`, `.claude/agents/` and `.claude/agent-memory/`. Delete them yourself if you don't want them.
:::

Next: [your first five minutes](/nihalism/start/first-five-minutes/).
