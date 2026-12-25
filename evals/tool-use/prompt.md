---
allowed_tools: [Skill, Read, Glob, Grep, Agent]
max_turns: 40
timeout_seconds: 600
---
Every time I ask how many customers were charged twice I get a different number. orders.csv is the export of card charges and refunds.csv lists the refunds. Charged twice means that the same order was charged more than once and the extra charge has not been refunded yet. Use the tool use pattern so that I get the same answer every time, and tell me the number. End your reply with a line in exactly this form: `Customers charged twice: <number>`
