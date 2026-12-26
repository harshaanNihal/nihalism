# Parallelization, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Start the calls together and give each a time limit. Decide beforehand what a missing answer means.
- Ask every call for the same shape, so code can join the answers.
- Cap how many run at once, or a rate limit will do it for you.
- Count the cost: every part pays again for the context it reads.
