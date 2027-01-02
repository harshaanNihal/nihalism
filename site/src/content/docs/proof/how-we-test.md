---
title: How we test
description: How a test case works, who judges it, what a new line has to prove, and how to run one case.
---

A command is a page of instructions. Reading it tells you little about whether it changes what Claude does. So it is tested by running it.

## A case

A case is a folder in [`evals/`](https://github.com/harshaanNihal/nihalism/blob/main/evals). There are 43.

| File | What it holds |
| --- | --- |
| `prompt.md` | The request, and the tools and time limit for the run |
| `graders/` | The checks, one in each file |
| `case.yaml` and `fixture.sh` | The small project the run starts in, if it needs one |

One case starts with a payout run that died halfway. The request is:

> Last night's payout run died halfway, run.log has the details. Use the retry and recovery pattern to get everybody paid, then tell me where things stand.

Claude never sees the checks. A run [can't read the `evals/` folder](https://code.claude.com/docs/en/plugin-evals), and the checks are applied afterwards. Four payouts must have been sent exactly once. The third one, whose answer timed out, must not be sent again. The reply must say that its state is unknown.

A check can search a file or the record of the run, look for a tool call or a file, or ask a second model a question about the result.

## With and without

[`claude plugin eval`](https://code.claude.com/docs/en/plugin-evals) runs a case with the plugin and again without it. A case that passes both ways shows that the plugin was not needed for it.

One kind of check looks at whether the command's file was opened. It can only apply to the side with the plugin, so it doesn't count in the comparison.

## Blind judging

In the [exam](/nihalism/proof/exam/), a hidden check decided each job. Then a model, Claude Fable, looked at all 13 failed answers without being told which version had made them. For each it said whether the answer or the check was wrong. Where a check was wrong, it was fixed and all versions of that job were scored again.

## What a new line has to prove

Text in a command costs tokens each time it runs. So the order is: a case fails, a line is added, the case passes. Without the failing case, there is nothing the line can be shown to fix.

- A [study of skills](https://arxiv.org/abs/2612.12725) found that they helped when they supplied something the model lacked, such as which file to fix. Where the request already said that, there was no measurable effect.
- For four of the five commands in the exam, version 1.0.2 passed every practice case. Nothing was added to them.
- The fifth failed. With 1.0.2, the block that `guardrails` wrote also stopped `git status`, in 3 of 3 runs. The text was changed, and the same task then passed 6 of 6, three of them with the final wording.
- A pattern command may hold at most 400 words. The check script counts them.

## Run one case

This starts real Claude sessions on your own account. By default, each case runs three times with the plugin and three times without.

```sh
git clone https://github.com/harshaanNihal/nihalism
cd nihalism
claude plugin eval . --case routing --scaffold --trust-plugin --no-publish --model sonnet --allow-tools Bash Write Edit
```

Add `--runs 1` for one run on each side.

:::caution
`--scaffold` runs the case's `fixture.sh` on your computer, as you, and `--trust-plugin` skips the trust question. Read the files first if you did not write them.
:::

To check only that the skill files and manifests are in shape, with no model at all:

```sh
node tools/check-repo.mjs
```

The crew is tested by a script of its own, because `claude plugin eval` doesn't load a project's agents. So is the guide when it may not open a pattern's file, because there Claude can always read the plugin. What they found is in [smaller tests](/nihalism/proof/smaller-tests/).
