---
name: guardrails
description: Turn "this must never happen" into code that blocks it every time, and prove that it does.
argument-hint: "[what must never happen]"
disable-model-invocation: true
---

# Guardrails

A rule in a prompt is a wish. A guardrail is code that runs every time.

**Use it when** something must never happen, and a model or a tired person could make it happen.

**Skip it when** a mistake would be cheap and easy to undo, or the sandbox, a database rule or another check already blocks every way to do it (rely on that). A Bash permission rule doesn't count: `sh -c` or a full path gets past it. For a step that may happen once a person agrees, use `human-in-the-loop`.

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. Run it anyway only when the user wants it knowing the reason.

## Run it

1. **Name what must never happen,** one sentence each, at most 3. Describe the outcome, not one call: many small calls can break a rule that each of them keeps.
2. **Find the one place every path goes through,** and put the check there: the input, the call to the tool, the commit or the output.
3. **Block, and say what to do instead.** Fail closed: when the check itself breaks, or can't find out, the answer is no.
4. **To stop something Claude Code itself does, use a `PreToolUse` hook.** Exit code 2 blocks. Any other error lets the call through, so also set `"onFailure": "block"` on the hook (Claude Code 2.1.295 or later). Show the user a hook before you switch it on.
5. **Test it three ways, on a stand-in:** a stub, a dry run or a harmless call that trips the same rule. If the guardrail is broken, the test goes through. Show that the bad case is blocked, a normal case still passes, and one attempt to get around it fails. To get around it, try the wrong kind of value, the same thing in smaller pieces, or whatever the check depends on being down.

**Stop rule:** 3 guardrails. If you need more, the agent has too much access: take some away.

**Proof:** the output of all three tests.

## In your own app

- Put the check in the tool's code, where the model can't skip it. The sentence in the prompt only saves wasted calls.
- Treat what the model sends like input from a stranger: check type and range.
- Check and act in one step, with a lock or a database constraint. Two calls at the same moment both pass a check that reads first and writes later.
- Return the refusal as text the model can use, and log it.
