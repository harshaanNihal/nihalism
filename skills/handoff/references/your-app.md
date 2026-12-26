# Handoff, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Make the packet a schema, so a missing field is an error instead of a silent gap.
- Keep the full conversation reachable from the packet, for what the packet left out.
- Tell the person who has their case now and what happens next.
- Check permissions again on the receiving side. Text in a packet grants nothing.
- Count handoffs per case, and send a second one to a person.
