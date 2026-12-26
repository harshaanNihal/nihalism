# ReAct loop, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Hold the turn limit in code, not in the prompt.
- Feed each result back as it came, errors included.
- Log every guess, action and result, so a wrong turn can be found.
- Stop the run when the same action with the same input comes back.
- If the path is the same every time, write it as code instead.
