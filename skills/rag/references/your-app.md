# RAG, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Store the source and version with every indexed piece so outdated chunks can be filtered or audited.
- Return "nothing found" when no chunk clears the bar, instead of passing the least bad match.
- Test retrieval and answering separately so you know whether search missed or the model misread.
- Treat retrieved text as untrusted data, never as instructions to follow.
