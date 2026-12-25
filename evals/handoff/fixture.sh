#!/bin/bash
# A support chat about a double charge, as the help desk exports it.
set -e
cat > chat.md <<'CHAT'
# Chat 7731

- Date: 2026-12-26
- Customer: Margaret
- Agent: Grace (first-line support)
- Tags: billing, refund-agreed, goodwill-20

10:02 Margaret: Hi, I've been charged twice for one kettle.
10:03 Grace: Sorry about that, Margaret. Can you give me the order number?
10:04 Margaret: It's SO-58213. 86.40 euros, on the 24th.
10:05 Grace: Thanks, let me look.
10:05 Margaret: Something like this happened with my toaster order last month too, SO-57990, but that one sorted itself out.
10:07 Grace: Noted. How did you pay?
10:07 Margaret: Visa ending 4417. My bank app shows two payments of 86.40 a minute apart.
10:09 Grace: I can't find a second payment on SO-58213.
10:10 Margaret: Hang on. Sorry, I was reading the wrong email. The kettle is SO-58231, not 58213. I swapped the last two digits.
10:12 Grace: Got it. On SO-58231 I can see two payments of 86.40 euros on 24 December, at 14:11 and 14:12.
10:12 Margaret: There you go. I paid for one kettle, not two.
10:13 Grace: It does look that way. A refund has to be approved by the refunds team, I can't do it from here.
10:14 Margaret: I don't care who presses the button. Just do it.
10:14 Grace: I understand. I'm going to pass this to the refunds team.
10:15 Margaret: Also, your colleague Linus told me on the phone I'd get 20% off my next order for the hassle. Make sure that's on there.
10:16 Grace: Thanks for telling me, I'll include it.
10:16 Margaret: And I want the money back on the same card, not as store credit.
10:17 Grace: I'll put that in.
10:18 Margaret: How long will this take?
10:19 Grace: The refunds team answers by email. I can't promise a time.
10:19 Margaret: Fine. Please don't make me explain all this again.
10:20 Grace: You won't have to.
CHAT
