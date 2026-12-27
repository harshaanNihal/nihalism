---
title: The exam
description: What an exam of 80 jobs with hidden checks, run with and without the plugin, shows and doesn't show.
---

The question was whether the plugin makes Claude's work better. Counted in right answers, not measurably.

## How it was done

- **80 jobs,** 16 for each of five commands. The five were picked because published studies show models failing at exactly what they are for.
- **Written blind.** Gemini wrote the jobs without seeing the commands. Claude Sonnet repaired them and showed that a right answer passes, a typical wrong one fails, and an untouched folder fails.
- **Three versions:** no plugin, plugin 1.0.2 and plugin 1.1.0. Each job ran once with each, on Claude Sonnet 5.6, so 240 runs.
- **A hidden check decided.** It looked at what was left behind: files, a ledger, or how the code held up when attacked.
- **Rules first.** They were written down before the first run, on 26 December 2026.

## The results

| Right answers, of 16 each | No plugin | 1.0.2 | 1.1.0 |
| --- | --- | --- | --- |
| `retry-and-recovery` | 15 | 16 | 16 |
| `guardrails` | 14 | 14 | 16 |
| `evaluator-optimizer` | 16 | 16 | 16 |
| `handoff` | 16 | 16 | 16 |
| `plan-and-execute` | 16 | 16 | 16 |
| **All 80, after corrections** | **77** | **78** | **80** |
| All 80, as first scored | 75 | 76 | 76 |

Some checks turned out to be wrong. Three jobs couldn't be solved as written. One check did not know the word "rejects". One check was made stricter, which the rules had not allowed for. All saved answers were then scored again. Both rows are shown so you can see what the corrections did.

## Why 80 against 77 is not a win

Version 1.1.0 got three jobs right that plain Claude got wrong, and none the other way round.

Suppose the plugin made no difference at all. Then each job where the two differ would be a coin toss for which side wins. Three tosses all landing the same way, on either side, happen one time in four.

That is what "p = 0.25" means. A result this lopsided turns up about one time in four by luck alone. The rules asked for less than one time in twenty before calling anything better.

## What it shows

- Claude without the plugin got 77 of 80 right. There was little left to fix.
- The plugin cost more. With 1.1.0, a job cost 21% more and took 29% longer.

## What it doesn't show

- That the two are equal. The test was only big enough to catch a large change, such as failures falling from 30% to 5%.
- Anything about the other ten patterns or the crew. They were not in it. Some of them have [smaller tests](/nihalism/proof/smaller-tests/).
- Much about other models. `guardrails` also ran on Claude Opus 5.6, where both plugin versions got all 16 right after corrections, and 13 as first scored. Nothing ran there without the plugin, and in 4 of the 32 runs Claude never opened the command's file.

## Check it yourself

The jobs, checks and results are in [nihalism-exam](https://github.com/harshaanNihal/nihalism-exam). The full method, every failure and every correction are in [the exam report](https://github.com/harshaanNihal/nihalism/blob/main/docs/exam-2026-12-26.md).

To confirm that each check passes a right answer and fails a wrong one, you need Python 3.10 or later and Node 22 or later:

```sh
git clone https://github.com/harshaanNihal/nihalism-exam
cd nihalism-exam
python3 exam.py prove
```

The jobs are public now. A later version of the plugin needs new ones.
