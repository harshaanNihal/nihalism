---
name: parallelization
description: Independent parts at the same time, or several answers to one question, then one checked result.
argument-hint: "[what to split or vote on]"
disable-model-invocation: true
---

# Parallelization

Parts that don't need each other don't have to wait for each other. There are two forms: split the job into different parts, or give the same question to several agents and vote.

**Use it when** the parts can all be done without waiting for each other, or one opinion isn't enough.

**Skip it when** one part needs another's result (`prompt-chaining`), two parts write the same file, or one agent would do the whole job in a few minutes and one opinion is enough. Several agents would not make that faster.

If a skip line fits, ask before you start any agent or change anything, even though the request names this pattern: one question, with the reason, and the plain version as your advice. If the session says nobody can answer, do the plain version and start the final answer with one sentence saying you left the pattern out and why.

## Run it

1. **Test that the parts are independent:** could each be done by someone who never hears from the others? If not, merge those parts.
2. **Make 2 to 5 parts,** and start them all in one message, one Agent call each.
3. **Write each brief to stand alone:** its question, its files, which of them it may change (none that another part touches), and the form of the answer: finding, file and line, how sure.
4. **Voting?** Use an odd number, and fix the winning rule before anyone answers.
5. **Combine:** join duplicates, then open the code or the source for every finding before you report it. Two agents agreeing is not evidence, because they share the same blind spots.

**Stop rule:** 1 round, 5 agents at most.

**Proof:** a table: finding, who found it, confirmed or dropped, and why.

## In your own app

- Start the calls together and give each a time limit. Decide beforehand what a missing answer means.
- Ask every call for the same shape, so code can join the answers.
- Cap how many run at once, or a rate limit will do it for you.
- Count the cost: every part pays again for the context it reads.
- Vote only on a short answer that code can compare, such as yes or no.
