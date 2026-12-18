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

### Writing lessons: don't assume the learner remembers earlier ones

The learner may do lessons weeks apart, so each lesson must stand on its own:

- Don't rely on "as we saw in lesson N" alone. Re-state the idea in a line or
  two, then link to the earlier lesson for the full story.
- Every code example should be understandable without outside context: show
  the implementation (or a clear description) of any function the example
  calls, rather than leaving the reader to guess what it does.
- Re-introduce terms and patterns (e.g. dependency injection, closures) with
  a short reminder the first time they appear in a lesson.

## Lessons

| # | Lesson |
|---|---|
| 01 | [Modern syntax essentials](lessons/01-modern-syntax/README.md) |
| 02 | [Destructuring & spread/rest](lessons/02-destructuring-spread-rest/README.md) |
| 03 | [Equality, truthiness & optional access](lessons/03-equality-truthiness-optional-access/README.md) |
| 04 | [Functions, closures & `this`](lessons/04-functions-closures-this/README.md) |
| 05 | [Higher-order functions & array methods](lessons/05-higher-order-functions/README.md) |
| 06 | [Objects & arrays in depth](lessons/06-objects-arrays-in-depth/README.md) |
| 07 | [Classes & prototypes (brief)](lessons/07-classes-and-prototypes/README.md) |
| 08 | [Promises](lessons/08-promises/README.md) |
| 09 | [Async/await](lessons/09-async-await/README.md) |
| 10 | [The event loop & timing](lessons/10-event-loop-and-timing/README.md) |
| 11 | [Modules: ESM vs CommonJS](lessons/11-modules-esm-vs-commonjs/README.md) |
| 12 | [Package management basics](lessons/12-package-management/README.md) |
| 13 | [Unit testing fundamentals](lessons/13-unit-testing-fundamentals/README.md) |
| 14 | [Testing async code & mocks](lessons/14-testing-async-and-mocks/README.md) |
| 15 | [Iterators & generators (brief)](lessons/15-iterators-and-generators/README.md) |
| 16 | [JSON & shaping data](lessons/16-json-and-shaping-data/README.md) |
| 17 | [Error handling patterns](lessons/17-error-handling-patterns/README.md) |
| 18 | [Recap: JS patterns that show up constantly in React](lessons/18-recap-react-patterns/README.md) |

See [docs/curriculum.md](docs/curriculum.md) for what each lesson covers in
more detail, and its write-up status.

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
