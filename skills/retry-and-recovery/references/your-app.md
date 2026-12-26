# Retry and recovery, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Retry only what is safe to repeat, on timeouts, dropped connections, 429 and 503. Never on 400, 401, 403 or 404.
- Retry in one layer only: three layers of three tries make 27 calls.
- Read how your provider treats keys. Stripe's v1 API replays the saved answer, even a 500, for at least 24 hours, then treats the key as new.
- Test with a provider that does the work, then times out. [This example](https://github.com/harshaanNihal/nihalism/tree/main/examples/double-charge) has one.
