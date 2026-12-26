# Prompt chaining, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Make each step its own model call, with a prompt for that job only.
- Write the gates as code. Ask a model to judge only what code can't.
- Give a step the saved output of the one before, not the whole history.
- Save every output, so a failed run starts again at the step that broke.
- A step that needs no judgement is plain code.
