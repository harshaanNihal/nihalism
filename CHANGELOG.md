# Changelog

All notable changes to nihalism are in this file. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.3.0] - 2027-01-03

### Added

- Interview first, `/nihalism:interview`: Claude asks the few questions whose answers change what gets built, before it builds. On four unclear jobs, run twice each, the first finished version had 19 of 24 wanted details right, against 7 of 24 for plain Claude, at about three times the cost. On two clear jobs it asked nothing.

### Changed

- The crew is one of the patterns now, and `pick` can suggest it. `/nihalism:crew` works as before, and so does a crew you already have.
- `orchestrator-workers` is for many parts that don't wait for each other. It used to say "too big for one context", which Claude Code's docs now call old advice.
- The crew no longer asks for a new session before its members can work.

### Fixed

- `pick` recommended workers for long jobs whose steps build on each other. It now recommends a plan.
- When `pick` isn't allowed to open a pattern's file, it says so and names the command that works without it.
- `crew review` listed the project's other agents as members of the crew.
- The description of `pick` was not valid YAML, so GitHub showed an error above the file.
- Several test checks passed wrong answers, and `check-repo.mjs` said `ok` for an empty skill.

## [1.2.1] - 2027-01-02

### Fixed

- `pick` no longer opens a pattern's file when you only want advice. It wasn't always allowed to, and then said so in its answer.

## [1.2.0] - 2026-12-28

### Added

- The crew, `/nihalism:crew`: a builder and a checker for one project, with a shared file for what all of them must know. In a test, a fact mentioned in passing was still used in the next session in 10 of 10 runs. With a team that plain Claude set up it was 1 of 10.
- A [documentation site](https://harshaannihal.github.io/nihalism/).
- `tests/crew`, the tests behind that number.
- This changelog, a contributing guide, a security policy and two issue forms.

### Changed

- The README is shorter. The smaller tests it listed are now on the site.

### Fixed

- The exam report described one of its studies wrongly: it had not measured general advice.

## [1.1.0] - 2026-12-26

### Added

- The README and `docs/exam-2026-12-26.md` report an 80-case exam: no measurable gain in right answers, and 21% more cost per job with 1.1.0.

### Changed

- The skills are shorter. The advice for building a pattern into your own code moved to `references/your-app.md`, which the skill says to read when you build the pattern into code.
- `guardrails` lets through everything its rule does not cover, so it no longer blocks normal work.
- `parallelization` no longer covers voting, where several agents answer one question.
- `react-loop` names its steps Guess, Test and Result, and its proof is every turn's guess, test and result.
- `pick` cites a study of parallel agents, in which Claude Code solved 59 of 100 coding tasks with them and 83 with one agent.

## [1.0.2] - 2026-12-26

### Fixed

- `retry-and-recovery` no longer lets a look-up that finds nothing clear a retry, because the first request can still land later.
- `guardrails` no longer treats a Bash permission rule as a block, since `sh -c` and full paths get past one.

### Changed

- `best-of-n`, `orchestrator-workers` and `parallelization` ask first when a job is too small for them, and do the plain version if nobody can answer.
- `pick` asks first when you ask for several agents and it picks none.

## [1.0.1] - 2026-12-26

### Changed

- `routing` redraws its classes only when 3 or more items, and more than 1 in 5, land in `unclear`.

### Fixed

- The README's measured numbers were corrected.

## [1.0.0] - 2026-12-26

### Added

- `pick`, the guide. `/nihalism:pick` answers with one pattern, or with none.
- Fifteen pattern commands, such as `/nihalism:routing`. Each has when to use it, when to skip it, its steps, a stop rule and the proof it must show.
- `examples/double-charge`, a small shop where a slow payment provider makes the customer pay twice.
- A README with a first measurement of the plugin against no plugin.
