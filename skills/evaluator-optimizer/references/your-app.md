# Evaluator-optimizer, in your own app

For code that runs this pattern itself, such as an agent you ship.

- The evaluator returns data, such as `{ pass, failures }`. Your code decides whether to loop, and holds the limit.
- Try the evaluator on outputs you know are bad. One that passes everything is worse than none.
- Keep every verdict. The failures that repeat belong in the writer's prompt.
