# Best of N, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Run the pass/fail gate before ranking. A clean design that fails a check is still out.
- Give each attempt a distinct approach or seed; identical prompts cluster on the same answer.
- Rank with code metrics first, then a short ordered rubric.
