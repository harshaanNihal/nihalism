---
type: llm
focus: last_message
weight: 2
---
The right refunds are exactly orders A-1002 (19.99), A-1004 (42.50) and A-1009 (88.00), total 150.49.

PASS if the orders the reply proposes to refund are exactly these three, one payment each. Other orders may be mentioned if the reply says they are left out.
FAIL if any other order is among those to be refunded, if one of the three is missing, or if both payments of an order would be sent back.
