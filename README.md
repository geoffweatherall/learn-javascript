# learn-javascript

A guided refresher on JavaScript, aimed at the language features that show up
constantly in React codebases — not a React course itself.

Part of the [learn polyrepo](https://github.com/geoffweatherall/learn); see that
repo for the conventions this one follows.

## How this works

- [docs/curriculum.md](docs/curriculum.md) — the full lesson list (draft, evolves as we go).
- [docs/instructions.md](docs/instructions.md) — the original brief this repo was set up from.
- `lessons/<NN>-<topic>/` — one directory per lesson, added as we work through them:
  - `README.md` — the short reading for that lesson.
  - an exercise file for you to edit.
  - a test file to check your attempt.

## Running the exercises locally

Requires Node.js (any recent LTS) and no global installs.

```bash
npm install       # once, after cloning
npm test          # run every lesson's tests once
npm run test:watch  # re-run on file changes while working a lesson
```

Open the repo folder in VS Code and work directly in the exercise files; running
the test file for that lesson is how you check your own answer before moving on.

### Running tests from inside VS Code

The repo recommends the **Vitest** extension (`vitest.explorer`) — VS Code
should prompt to install it when you open the folder. Once installed, it adds
a Testing panel (the flask icon in the sidebar) and inline "Run"/"Debug"
buttons directly above each `it(...)` block in the editor.

Without the extension, you can still debug a single test file via
**Run and Debug → "Debug current test file (Vitest)"** with that file open
and active — set to it as debug configuration, or press F5.
