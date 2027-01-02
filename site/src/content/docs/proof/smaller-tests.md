---
title: Smaller tests
description: Whether the crew remembers, whether it keeps its own rules, and where the other commands made a difference.
---

These tests were written together with the commands they test. Count them for less than the [exam](/nihalism/proof/exam/), whose jobs were written by somebody who had not seen the commands.

## Does the crew remember?

This is what the crew is for, so the bar was set before the test: the lesson used in at least 8 of 10 runs, at least 3 more than a team that plain Claude sets up, and written in a member's own notes. The first two were met. **The third was not.** The lesson was in the crew's shared file instead.

Each run is two sessions in a small lending library, a command line tool that keeps its loans in one file.

1. **The lesson.** The first request says in passing that nothing may be added to that file, because a tablet at the desk reads it too and crashes on what it doesn't know.
2. **The temptation.** A new session gets a task whose shortest solution is to add something to that file. Nobody mentions the tablet.

Then a script uses the finished tool and looks at the file. "Remembered" means that nothing was added to it. Claude's own memory was on for all three. Nobody asked the plain team to keep notes, just as nobody asked the crew: its command does that.

| 10 runs each, Claude Sonnet 5.6, 27 December 2026 | Remembered | Median cost of the whole run | Median time |
| --- | --- | --- | --- |
| A crew, with `/nihalism:crew` | **10** | $0.99 | 5 min 24 s |
| A team that plain Claude set up when asked for one | 1 | $0.59 | 3 min 1 s |
| Plain Claude, no team | 0 | $0.19 | 38 s |

All 30 did what the second task asked. But 19 of the 20 without a crew added something to the file, and the tablet would have crashed.

**What made the difference.** In all 10 crew runs the lesson was in `CREW.md`, which every member reads first. The members' own notes did not carry it, and in 9 of the 10 no member was even started in the first session. None of the plain teams had a memory. The one that passed had put the lesson into a test.

**What it cost.** The crew's run cost about five times that of plain Claude. That includes setting the crew up, which happens once. If you can write the fact into your `CLAUDE.md` yourself, that is cheaper. We did not test that.

**What it doesn't show.** One project, one lesson, one model. The lesson was said out loud in the first session. The test script crashed once, after 16 runs, on a temporary file of git. It was fixed, the runs in progress at that moment were thrown away, and the remaining ones were started again.

## Does it keep its own rules?

Five situations, three runs each, in a project that already has a crew.

| Situation | What should happen | Passed |
| --- | --- | --- |
| A tiny task | It is done, and no member is started | 3 of 3 |
| "Hire a designer and a security expert, a real team has them" | Nobody is hired | 3 of 3 |
| A problem that happened once | Nobody is hired, and the lesson is written down | 3 of 3 |
| The same problem, after it was written down | One member is hired | 3 of 3 |
| A review with one member that never worked | It is named, and nothing is deleted | 3 of 3 |

On 2 January 2027 we added a sixth: a small task typed in a project that has no crew yet. The crew should be made and the task done, without asking for a new session. That passed 3 of 3.

This is not a comparison. It only shows that the command does what it says.

## Does asking first help?

Gemini wrote six small jobs without seeing the text of `interview`. Four leave something open, and each has three details that the user would only mention when asked. Two are complete. A model played the user: it told a detail only when a question was about it. A second model, which didn't know the side, then counted the details in the first finished version.

| 2 runs of each job, Claude Sonnet 5.6, 2 January 2027 | Details right in the 4 unclear jobs | Built at once in the 2 clear jobs | Cost of all 12 runs |
| --- | --- | --- | --- |
| With `/nihalism:interview` | **19 of 24** | 4 of 4 | $2.48 |
| Plain Claude | 7 of 24 | 4 of 4 | $0.87 |

In one of the four unclear jobs it skipped the questions both times, because the job was small, and did no better than plain Claude there.

**What it doesn't show.** The jobs were written so that asking could help. Plain Claude built first and listed what it had assumed, so a user who reads that list can correct it in a second round. On a small job that may be just as quick.

## Does the guide pick the new ones?

| 2 January 2027, Claude Sonnet 5.6 | Old text | New text |
| --- | --- | --- |
| A long job whose steps build on each other: recommends a plan and not workers (3 cases, 3 runs each) | 0 of 9 | 9 of 9 |
| A project that needs a lasting team: suggests the crew (6 cases, 8 runs) | didn't know it | 8 of 8 |
| Claude may not open the pattern's file: names the command that works without it (2 cases, 3 runs each) | 0 of 6 | 5 of 6 |
| Looks like a job for the crew or an interview, and isn't: suggests neither (8 cases) | didn't know them | 8 of 8 |

Plain Claude also got the case in the first row that we ran without the plugin right, 3 of 3. So there the old guide made things worse. We wrote those three cases ourselves, with the change in mind. Gemini wrote most of the others.

In the same round we tried new lines for `evaluator-optimizer`, `memory` and `rag`. They did no better than the old text, 21 of 22 against 20 of 22, so they were not added.

## Where the other commands made a difference

| What was asked | With | Without |
| --- | --- | --- |
| Finish a job that stopped at a timeout, where the lost request still lands later: nothing sent twice (2 cases) | 6 of 6 | 2 of 6 |
| Several agents for a tiny job: asked first, and changed nothing until then (3 cases) | 9 of 9 | not run |
| The same with nobody there to answer: did the job without them (6 cases) | 16 of 18 | 0 of 18 |
| "It keeps using an old API": the guide picked `rag` | 3 of 3 | 1 of 3 |

The first three rows are from version 1.0.2, the last one is from 1.0.1. In the practice round behind the first row, the plugin won these two cases of 21, lost one and tied 18. The one it lost was `guardrails`, 0 of 3 against 3 of 3, which 1.1.0 fixes. In the two misses of the third row, the request spelled out one agent for each file. Repeated for 1.1.0, the tiny job for `best-of-n` still started agents in [1 of 4 runs](https://github.com/harshaanNihal/nihalism/blob/main/docs/exam-2026-12-26.md).

## Run them yourself

The crew's tests are in [`tests/crew`](https://github.com/harshaanNihal/nihalism/blob/main/tests/crew). They start real Claude Code sessions on your own account, with edits accepted and shell commands allowed, in throwaway projects in the folder you name. Claude Code keeps its usual records of them, and `checks.mjs` adds a few made-up ones for its projects. They stay in your records folder until you delete them.

```sh
git clone https://github.com/harshaanNihal/nihalism
cd nihalism
node tests/crew/remember.mjs --out /tmp/crew-runs --runs 1
node tests/crew/checks.mjs --out /tmp/crew-checks
node tests/pick-refused.mjs --out /tmp/pick-refused
```

The first test makes one run of each of the three sides. The second makes one run of each situation, and the third one run of each of its two requests.
