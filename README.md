# Office Hours: the confidently wrong student version

A game where the AI is the student and you are the tutor.

To rename the game, edit `src/game/name.ts` and the title in `index.html`.

To rename a student, edit `src/game/students.ts`. Their pictures are in
`src/pixel/studentArt.ts`.

```sh
npm install
npm test        # runs the tests and re-runs them when you save
npm run worker  # runs the Worker, which talks to Gemini
npm run dev     # opens the game (keep the Worker running)
npm run chat    # talk to a student in the terminal (keep the Worker running)
npm run judge   # tries sample messages on the judge
```

Game rules live in `src/game/` as plain TypeScript, with no LLM calls.

The Worker in `worker/` holds the prompts and the API key. To set the key, copy
`.dev.vars.example` to `.dev.vars` and paste your Gemini key into it. Git ignores
`.dev.vars`, so the key stays on your computer.
