---
name: interview
description: Ask the few questions whose answers change what gets built, before building it.
argument-hint: "[what you want built]"
disable-model-invocation: true
---

# Interview first

The wrong thing gets built just as carefully as the right one. The user knows things that no file says, and one round of questions brings them out.

**Use it when** two people could read the request, build different things, and both be right.

**Skip it when** the finish line fits in one sentence, or the result is small and easy to change once the user has seen it.

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. Run it anyway only when the user wants it knowing the reason.

## Run it

1. **Look first.** Read the code, the docs and the history that the request touches. What they answer is not a question for the user.
2. **List what is still open,** and give each point the two answers you think most likely. If both lead to the same work, drop it.
3. **Ask the rest in one go,** at most 5, the one that changes most first. Give each its choices, your recommendation, and what it changes. Use the `AskUserQuestion` tool if you have it. Build nothing yet.
4. **Write the answers down as a short spec:** what gets built, what doesn't, and a check for each requirement. Show it, and wait for a yes.
5. **Build from the spec and run its checks.** If something new turns up that changes the work, ask about it then.

**Nobody there to answer?** Take your own recommendation for each point, build the part that is easiest to change, and put what you assumed at the top of the answer.

**Stop rule:** 2 rounds of questions. What is open after that, decide yourself and say so.

**Proof:** the spec, with the answer that decided each requirement and the result of its check.

**Building this into an app's code?** Read `references/your-app.md` too.
