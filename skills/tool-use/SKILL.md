---
name: tool-use
description: Where the agent would guess, give it something to look it up with.
argument-hint: "[what keeps being guessed]"
disable-model-invocation: true
---

# Tool use

A model fills a gap with a likely answer, and a likely answer reads just like a looked-up one. Find the gaps and look them up.

**Use it when** the answer depends on things nobody has looked at, or the same question gets a different answer each time.

**Skip it when** everything needed is already in the conversation (just answer), or a tool for it already exists (use that).

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. Run it anyway only when the user wants it knowing the reason.

## Run it

1. **List the guesses,** at most 5, each as "I would be guessing …". For a count or a sum, include what one row stands for, which values each column holds and whether any ID appears twice.
2. **For each, look for an existing way first:** a command, a log, an API, a test.
3. **Only then write one:** one job, named for that job, full paths, read only unless asked otherwise, and an error message that says what to do instead. For a question that will come back, save the tool as a file with the definitions written in it, so the next answer is the same one.
4. **Try it before you trust it,** on a case where you already know the answer and on a bad input.
5. **Use it and quote what it returned.** Whatever is still not looked up is called a guess in the answer.

**Stop rule:** when the same call fails 2 times with the same error, change the tool or the input instead of trying a third time.

**Proof:** a table: guess, call, what came back.

## In your own app

- Give a tool's description as much care as the prompt, with an example and when not to use it.
- Make wrong use hard, for example by taking full paths instead of relative ones.
- Return errors as text the model can act on.
- Keep the tools that read apart from the tools that write.
