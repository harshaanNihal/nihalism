# Orchestrator and workers, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Have workers return data in a fixed shape, so joining them takes no guessing.
- Give each worker only the tools its part needs.
- Put the limits on workers, rounds and tokens in code, not in the prompt.
- Log every brief. When a worker goes wrong, read its brief first.
- Expect a worker to fail, and be able to run that one part again (see `retry-and-recovery`).
