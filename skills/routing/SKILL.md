---
name: routing
description: Sort each request by kind first, then treat every kind with its own instructions.
argument-hint: "[what to sort]"
disable-model-invocation: true
---

# Routing

Instructions written for every kind of request fit none of them well. Decide what each one is before deciding what to do with it.

**Use it when** requests of different kinds arrive together and each kind needs its own handling.

**Skip it when** they all get the same treatment anyway (give it to all of them), or there is just one and its kind is obvious (handle it).

If a skip line fits, do the plain version, even though the request names this pattern. Start the final answer with one sentence saying that you left it out and why. Run it anyway only when the user wants it knowing the reason.

## Run it

1. **Write the classes before reading the items closely:** at most 6, each with what belongs there, what happens to it (its own short brief, tool, model or person) and one example. One class is always `unclear`, and what happens to it is one question back to the sender.
2. **Sort every item before working on any,** and note the words that decided it. Go by what is asked, not by what the sender calls it. An item holding two requests becomes two rows.
3. **Put these first, whatever their class:** anything about safety, money already taken or someone else's data. A light tone doesn't lower them.
4. **Give each class its own brief,** holding only what that class needs. Simple classes can go to a cheaper model (`model: haiku` on the Agent tool).
5. **Do what was asked, no more.** Asked to sort, hand back the sorted items with their briefs and replies: fixing what an item reports is a separate job. Asked to handle them, take the urgent ones first.

**Stop rule:** if 3 or more items, and more than 1 in 5, land in `unclear`, the classes are wrong. Redraw them once, then ask the user.

**Proof:** a table: item, class, deciding words, what happens next.

## In your own app

- Have the router return one name from a fixed list. Treat anything else as `unclear`.
- Route with code or a small model, and keep the large one for the classes that need it.
- Check for urgent signs on every message, apart from the router and before it.
- Test the router alone, on real messages you labelled yourself, including ones with two requests.
- Log the class with each answer, so a wrong route can be traced.
