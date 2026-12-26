# Tool use, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Give a tool's description as much care as the prompt, with an example and when not to use it.
- Make wrong use hard, for example by taking full paths instead of relative ones.
- Return errors as text the model can act on.
- Keep the tools that read apart from the tools that write.
