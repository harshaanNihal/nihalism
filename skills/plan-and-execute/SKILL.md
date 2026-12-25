---
name: plan-and-execute
description: Write the steps down with a check for each, work through them, and change the plan in the open when it turns out wrong.
argument-hint: "[the long job]"
disable-model-invocation: true
---

# Plan and execute

On a long job the goal drifts and steps get skipped. A written plan holds both, as long as it is allowed to change.

**Use it when** the job has more than three steps and you know enough to name them.

**Skip it when** it is three steps or fewer (just do them), or nothing is known yet (look first, or use `react-loop`).

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. Run it anyway only when the user wants it knowing the reason.

## Run it

1. **Look before you plan,** just enough to know the parts.
2. **Write the plan where it survives:** the task list, or a file for long work. 3 to 9 steps, each with its result and the check that will show it, such as a command and the output that means it passed.
3. **Put first the step most likely to sink the plan.** Finding out early is cheap.
4. **Do one step, run its check, and write the evidence beside it.** A step is done only when the evidence is there.
5. **Before each next step, read the rest of the plan** and ask whether it still holds. When it doesn't, cross the old line out, write the new one under it and say why. The old line stays readable.

**Stop rule:** 2 changes for the same reason mean the plan rests on something false. Stop, find it, and plan again.

**Proof:** the plan itself, with evidence beside each step and the crossed-out lines still there.

## In your own app

- Keep the plan as data (step, check, status, evidence), so a restart knows where it was.
- Let your code mark a step done from the check's result. The model saying "done" is a claim.
- Let the model replan, and cap how often in code.
- Show the plan to the user before a long run. A wrong plan is cheaper to fix than wrong work.
