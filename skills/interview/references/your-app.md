# Interview first, in your own app

For code that runs this pattern itself, such as an agent you ship.

- Ask for the questions as data (question, choices, recommendation, what it changes), so your app can show them as a form.
- Cap the number of questions in code. A model that may ask will ask.
- Save the answers with the job. A restart must not ask again.
- Give each question a default and a time limit, and show the user which defaults were used.
- Count how often users change the recommendation. A question whose answer never changes can go.
