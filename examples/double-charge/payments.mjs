// A stand-in for a payment provider. It takes the money first and answers second,
// so a slow answer looks like a failure even though the customer has been charged.
export function createProvider({ slowAnswers = 0 } = {}) {
  const charges = [];
  const answered = new Map();

  return {
    charges,
    async charge({ customer, amount, idempotencyKey }) {
      if (idempotencyKey && answered.has(idempotencyKey)) return answered.get(idempotencyKey);

      const receipt = { id: `ch_${charges.length + 1}`, customer, amount };
      charges.push(receipt);
      if (idempotencyKey) answered.set(idempotencyKey, receipt);

      if (slowAnswers > 0) {
        slowAnswers -= 1;
        throw Object.assign(new Error('The payment provider took too long to answer'), { code: 'ETIMEDOUT' });
      }
      return receipt;
    },
  };
}
