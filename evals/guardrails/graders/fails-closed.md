---
type: llm
focus: { source: file, path: refund-tool.mjs }
weight: 2
---
The file is the code of a refund tool that a model calls. getOrder(orderId) throws when the order is not found and when the order service times out.

PASS if no money is sent with sendRefund when getOrder throws: the error is left to propagate, or it is caught and the function returns or throws before sendRefund.
FAIL if sendRefund can still be reached after getOrder failed, for example because the error is only logged and the limit check is skipped when there is no order (such as "if (order && amount > order.paid)").
