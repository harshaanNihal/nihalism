<a href="https://harshaannihal.github.io/nihalism/">
<img src="docs/images/banner.png" alt="nihalism for Claude Code. Seventeen applied. None were needed. Seventeen drawn passport photos with a red stamp: Not needed.">
</a>

# nihalism

Seventeen AI agent patterns as commands for Claude Code, and a guide that will usually tell you that you need none of them.

An agent pattern is a way to set up an AI agent's work, such as keeping notes or having another agent check it.

**[Read the docs](https://harshaannihal.github.io/nihalism/)** · [Which pattern do I need?](https://harshaannihal.github.io/nihalism/start/do-i-need-a-pattern/) · [The exam](https://harshaannihal.github.io/nihalism/proof/exam/) · [Changelog](CHANGELOG.md)

<img src="docs/images/pick.gif" alt="A Claude Code session. Somebody asks /nihalism:pick how to set up four agents for a bot that answers questions about a two-page returns policy. The answer: set up none of the four, use one model call with the whole policy in the system prompt.">

*A real session on Claude Sonnet 5.6, at its real speed, in this project's colours.*

## Install

```sh
claude plugin marketplace add harshaanNihal/nihalism
claude plugin install nihalism@nihalism
```

Then start a new session and describe your problem to the guide:

```text
/nihalism:pick our support agent says "fixed", and a week later the bug is back
```

## The guide

`/nihalism:pick` looks at the task, at what done means and at which symptom has really been seen. It answers with one pattern or with none.

## The seventeen

| Type this | When you see this |
|---|---|
| `/nihalism:interview` | It builds the wrong thing, and builds it well |
| `/nihalism:prompt-chaining` | The steps are known, but one prompt skips or blends them |
| `/nihalism:routing` | Different kinds of request get the same treatment |
| `/nihalism:parallelization` | Independent checks wait for each other |
| `/nihalism:tool-use` | The agent states things it could have looked up |
| `/nihalism:react-loop` | Nobody knows the cause, and each step depends on what the last one showed |
| `/nihalism:plan-and-execute` | It loses track on a long job |
| `/nihalism:orchestrator-workers` | Many parts, not known until you look, and none waits for another |
| `/nihalism:handoff` | Someone better placed must take over the conversation |
| `/nihalism:evaluator-optimizer` | "Fixed" keeps turning out not to be fixed |
| `/nihalism:best-of-n` | The first answer that passes isn't good enough |
| `/nihalism:rag` | It uses an API that is old or doesn't exist |
| `/nihalism:memory` | It makes the same mistake again next session |
| `/nihalism:crew` | Session after session, this project's rules are forgotten and faults slip through |
| `/nihalism:guardrails` | Something must never happen |
| `/nihalism:human-in-the-loop` | The next step can't be undone |
| `/nihalism:retry-and-recovery` | A step fails now and then, for a reason outside your code |

Every one says which steps to take, when to stop and what proof to show you. All but `crew` also say when to use it and when to skip it. [What each of the seventeen does](https://harshaannihal.github.io/nihalism/commands/patterns/), on one page.

## What the crew remembered

`/nihalism:crew` gives a project a builder and a checker, a shared file for what everybody must know, and notes for each of them. A small task starts nobody. A third member comes only when a problem returns after it was written down, or when the work needs something neither can do.

We told each side something in passing, then gave a new session a task that tempted it to forget:

| 10 runs each | Still acted on it | Median cost |
|---|---|---|
| The crew | **10** | $0.99 |
| A team that plain Claude set up | 1 | $0.59 |
| Plain Claude, no team | 0 | $0.19 |

The crew's cost includes setting it up once. It was the shared file that carried the fact, not the members' own notes, and nobody had asked the plain team to keep any. One small project, one model, and a test written together with the command. [How it was done](https://harshaannihal.github.io/nihalism/proof/smaller-tests/).

## Does it help?

**Not measurably, if you count right answers.** In an exam of 80 unseen jobs on five of the patterns, Claude Sonnet 5.6 got 77 right without the plugin and 80 with version 1.1.0, after corrections to the checks (75 and 76 as first scored). A difference this small can be chance (p = 0.25), and a job cost 21% more. [The report](docs/exam-2026-12-26.md) has every failure and every correction, and [`nihalism-exam`](https://github.com/harshaanNihal/nihalism-exam) has the jobs.

**So why use it?** For what a score doesn't show: a procedure that is the same every time, a stop rule, proof to look at, and a guide that tells you when you don't need any of it.

Only the description of `pick` is loaded in every session. There are no hooks, no background processes and no network calls.

## Change it

[CONTRIBUTING.md](CONTRIBUTING.md) has the one rule: a new line in a skill needs a test that fails without it. `node tools/check-repo.mjs` checks the shape of all eighteen skills.

## Credits

Several of the patterns come from Anthropic's [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents). The idea of a team that lives in the repository comes from [Squad](https://github.com/github/squad) by Brady Gaster and contributors. The site's fonts, Archivo and Courier Prime, come with the [SIL Open Font License](site/src/fonts/OFL.txt). The words, the drawings and the tests are our own, and this is not an official project of any of them.

nihalism is free. If it helps you, you can [donate through GitHub Sponsors](https://github.com/sponsors/harshaanNihal).

[MIT license](LICENSE).
