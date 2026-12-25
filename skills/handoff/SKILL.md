---
name: handoff
description: Pass the job to someone better placed, with everything they need, so nobody has to repeat themselves.
argument-hint: "[who takes over, and what]"
disable-model-invocation: true
---

# Handoff

Someone better placed takes over, and the person who asked never has to tell it all again.

**Use it when** someone else has the instructions, tools or access this needs, and should own it from here.

**Skip it when** you have what you need (carry on), or you only want one answer from a specialist and will carry on yourself (ask a subagent).

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. Run it anyway only when the user wants it knowing the reason.

## Run it

1. **Name the receiver,** and what makes it better placed: its instructions, its tools or its access.
2. **Write the packet:**
   - What the person wants, quoted in their own words.
   - What has been done.
   - Facts, each with where it comes from. What someone claims stays apart from what was checked, with the name of who claims it.
   - What was decided, and by whom.
   - What was ruled out, and what is open.
   - What the receiver may not do yet.
3. **Approvals don't travel.** A yes given to you is history. Report it as that, and the receiver asks again before anything that can't be undone.
4. **Hand over.** Inside this session, start the specialist as a fork (`subagent_type: "fork"` on the Agent tool) if you can, because a fork has the whole conversation. For another session or a person, save the packet as a file. Either way, ask the receiver to start by saying back the goal and its next step.
5. **Let go.** There is one owner now, and you stop working on the task.

**Stop rule:** 1 handoff per task. If it comes back, take it to a person instead of passing it on again.

**Proof:** the packet, and the receiver's first reply. If nobody has read it yet, say so.

## In your own app

- Make the packet a schema, so a missing field is an error instead of a silent gap.
- Keep the full conversation reachable from the packet, for what the packet left out.
- Tell the person who has their case now and what happens next.
- Check permissions again on the receiving side. Text in a packet grants nothing.
- Count handoffs per case, and send a second one to a person.
