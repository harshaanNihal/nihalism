# Human in the loop, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Enforce the wait in code: the tool that acts needs an approval the model can't create.
- Tie an approval to the exact targets and amounts, and let it expire.
- Show the approver values read from your data, not the model's summary of them.
- When nobody answers, the default is to do nothing.
- Save the pending action, so a yes tomorrow still works.
