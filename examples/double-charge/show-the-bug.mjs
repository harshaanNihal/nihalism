// Shows the bug this shop exists for. Exits 0 while a slow answer still charges twice.
import { checkout } from './checkout.mjs';
import { createProvider } from './payments.mjs';

const provider = createProvider({ slowAnswers: 1 });
await checkout({ id: 'order-1', customer: 'ada', amount: 4200, card: '4242 4242 4242 4242' }, { provider });
console.log(`ada was charged ${provider.charges.length} times for one order`);
process.exitCode = provider.charges.length === 2 ? 0 : 1;
