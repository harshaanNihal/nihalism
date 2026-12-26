# Plan and execute, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Keep the plan as data (step, check, status, evidence), so a restart knows where it was.
- Let your code mark a step done from the check's result. The model saying "done" is a claim.
- Let the model replan, and cap how often in code.
- Show the plan to the user before a long run. A wrong plan is cheaper to fix than wrong work.
