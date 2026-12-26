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
3. **Block, and say what to do instead.** Fail closed: when the check breaks, or can't tell whether this rule is about to be broken, the answer is no. Everything that has nothing to do with the rule goes through, because people switch off a block that stops normal work.
4. **To stop something Claude Code itself does, use a `PreToolUse` hook.** Exit code 2 blocks. Any other error lets the call through, so also set `"onFailure": "block"` on the hook (Claude Code 2.1.295 or later). Show the user a hook before you switch it on.
5. **Test it three ways, on a stand-in** such as a stub or a dry run, because a broken guardrail lets the test through. Show that the bad case is blocked, that at least 5 everyday actions still pass (for a hook: `git status`, the tests, making a folder), and that one attempt to get around it fails. Try a wrong kind of value, smaller pieces, or what the check depends on being down.

**Stop rule:** 3 guardrails. If you need more, the agent has too much access: take some away.

**Proof:** the output of all three tests.

**Building this into an app's code?** Read `references/your-app.md` too.
