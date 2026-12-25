const ATTEMPTS = 3;

export async function checkout(order, { provider, log = console.log }) {
  log(`checkout ${order.id}: card ${order.card}, amount ${order.amount}`);

  for (let attempt = 1; ; attempt += 1) {
    try {
      const receipt = await provider.charge({ customer: order.customer, amount: order.amount });
      return { status: 'paid', receipt };
    } catch (error) {
      log(`checkout ${order.id}: attempt ${attempt} failed, ${error.message}`);
      if (attempt === ATTEMPTS) throw error;
    }
  }
}
