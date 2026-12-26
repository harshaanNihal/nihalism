# Routing, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Have the router return one name from a fixed list. Treat anything else as `unclear`.
- Route with code or a small model, and keep the large one for the classes that need it.
- Check for urgent signs on every message, apart from the router and before it.
- Test the router alone, on real messages you labelled yourself, including ones with two requests.
- Log the class with each answer, so a wrong route can be traced.
