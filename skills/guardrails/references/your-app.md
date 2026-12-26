# Guardrails, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Put the check in the tool's code, where the model can't skip it. The sentence in the prompt only saves wasted calls.
- Treat what the model sends like input from a stranger: check type and range.
- Check and act in one step, with a lock or a database constraint. Two calls at the same moment both pass a check that reads first and writes later.
- Return the refusal as text the model can use, and log it.
