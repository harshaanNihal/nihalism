---
title: Limits
description: What nihalism can't do, what has not been tested, and where the tests are weak.
---

## It does not make Claude smarter

In the [exam](/nihalism/proof/exam/), the plugin showed no measurable gain in right answers. It made jobs cost more and take longer. What it offers is a procedure that is the same each time, a place to stop, something to look at, and a guide that often says no.

## What it can't do

- **Enforce anything.** A command is text that Claude reads. The plugin has no hooks. A step, a stop rule or a proof can be skipped.
- **Make sure it is read.** On Claude Opus 5.6, in 4 of 32 `guardrails` runs, Claude never opened the file, although the request named the pattern.
- **Lock the checker.** A member with memory has the right to write files. Its instructions say not to fix what it checks, which is a rule and not a lock.
- **Give an independent opinion.** Two agents agreeing is not evidence, because they share the same blind spots.
- **Remember what was not written.** A crew member keeps notes and reads `CREW.md`. The rest of its run is gone the next time.

## What has not been tested

- **Twelve of the seventeen patterns** were not in the exam.
- **The crew on real work.** It remembered a lesson in 10 of 10 [test runs](/nihalism/proof/smaller-tests/), in one small project with one model. Whether it builds better software was not measured.
- **Whether the guide picks well** was not part of the exam. Each job named its pattern. The repository has a few cases for the guide.
- **Long work over several sessions.** Each exam job was one request in a small folder.
- **Other coding agents.** Nothing in the repository runs the plugin with anything but Claude Code.

## Where the tests are weak

- **One run for each job,** and mostly one model.
- **Too easy.** Plain Claude got 96% of the exam right, so there was little room to show a gain.
- **Written by models.** The jobs, the repairs and the commands all came from models. Gemini wrote the jobs, and also reviewed the text of version 1.1.0, in a separate session that had not seen them.
- **Checks can be fooled.** Some look for words and can be wrong both ways. Some wrong answers known to pass are [listed](https://github.com/harshaanNihal/nihalism-exam#limits).
- **The exam is used up.** Its jobs are public.
- **Smaller tests with bigger differences** exist, for example on finishing a job after a timeout. They were written together with the commands, so they count for less. They have [their own page](/nihalism/proof/smaller-tests/).
