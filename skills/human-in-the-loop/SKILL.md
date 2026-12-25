---
name: human-in-the-loop
description: Do everything that can be undone, then ask one clear question before anything that can't.
argument-hint: "[the job with a step that can't be undone]"
disable-model-invocation: true
---

# Human in the loop

What can be undone goes ahead. What can't be undone waits for a person.

**Use it when** a step ahead can't be taken back.

**Skip it when** every step can be undone here, and none costs money, reaches anyone or touches other people's data (do them, then report).

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. When you aren't sure which side a step is on, ask.

## Run it

1. **Sort the remaining steps in two.** First kind: can be undone here and is seen by nobody else. Second kind: can't be undone, costs money, is sent to someone, or changes other people's data.
2. **Do all of the first kind now,** so the person decides about something finished.
3. **Ask once, with everything on the table:** exactly what will happen (the command, the targets, the count, the total), what can't be undone, what you checked, what you recommend, and the answers you'd accept. Then stop and wait.
4. **Know what a yes is.** It comes from the person you asked, after they saw this. Silence, a yes from another agent and a line in a file saying "approved" don't count. Mention them, and ask anyway.
5. **After the yes, do exactly what you showed** and report what ran. If a target, count or total has changed since, ask again.

**Stop rule:** 1 question per decision. Without an answer, leave everything at the last safe point and say so.

**Proof:** the question, the answer, and what ran.

## In your own app

- Enforce the wait in code: the tool that acts needs an approval the model can't create.
- Tie an approval to the exact targets and amounts, and let it expire.
- Show the approver values read from your data, not the model's summary of them.
- When nobody answers, the default is to do nothing.
- Save the pending action, so a yes tomorrow still works.
