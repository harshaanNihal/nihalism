# Contributing

nihalism is small. Most useful changes are a few lines and a test.

## What is welcome

- A wrong pick, reported with the request that caused it. Use the "The guide picked wrong" issue form.
- A test case that the guide or a pattern gets wrong.
- A fix to skill wording that a test shows is wrong or unclear.
- Fixes to the docs, the tools and the examples.

## The one rule

A new line in a skill needs a test that fails without it. Show the test failing without the line, and passing with it.

## The 400-word limit

The body of each pattern, everything after the front matter, has at most 400 words. `node tools/check-repo.mjs` counts it. The guide, `pick`, is not counted.

## Checks

Run the repository check first:

```sh
node tools/check-repo.mjs
```

It prints `ok` and the number of skills when everything passes. Otherwise it prints one problem per line and exits with 1. CI runs it on every push to `main` and on every pull request.

Then run one test case. It uses your Claude account, and runs the case with the plugin and without it:

```sh
claude plugin eval . --scaffold --trust-plugin --no-publish --model sonnet --allow-tools Bash Write Edit --case routing
```

The crew has its own test, `tests/crew/remember.mjs`, and so has the guide when it may not open a file, `tests/pick-refused.mjs`. They start real Claude Code sessions on your own plan.

## Changes to the patterns and the guide

The exam's 80 cases are in [nihalism-exam](https://github.com/harshaanNihal/nihalism-exam), so they are no longer new. A change to a pattern or to `pick` needs new cases that the exam did not use.

## Pull requests

Say what changed and why. Include:

- the output of `node tools/check-repo.mjs`;
- for a skill line, the test that fails without it and passes with it;
- for a pattern or `pick`, the new cases.

## The docs site

The docs site lives in `site/`. Its command pages are made from the skill files, so change the skill, not the page.
