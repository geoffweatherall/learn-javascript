# Curriculum

A first-cut list of lessons. This is a draft to react to, not a commitment — order
and scope will shift once we see how the first couple of lessons actually go.

Each lesson directory gets: a short `README.md` (the reading), an exercise file
you edit, and a test file you run to check yourself. Every lesson's doc includes
a short "where this shows up in React" note, even though we're not teaching
React itself yet.

Status: **Planned** (not started), **Active** (in progress), **Done**.

## A — Foundations & modern syntax

| # | Lesson | Covers | Status |
|---|---|---|---|
| 01 | Modern syntax essentials | `let`/`const` & scoping, template literals, arrow functions vs `function`, default parameters | Planned |
| 02 | Destructuring & spread/rest | object/array destructuring (incl. in function params), spread in arrays/objects, rest params | Planned |
| 03 | Equality, truthiness & optional access | `===` vs `==`, truthy/falsy, `typeof`, optional chaining `?.`, nullish coalescing `??` | Planned |

## B — Functions, `this`, and functional patterns

| # | Lesson | Covers | Status |
|---|---|---|---|
| 04 | Functions, closures & `this` | closures, lexical `this` in arrow functions vs regular functions, why this matters for event handlers | Planned |
| 05 | Higher-order functions & array methods | `map`/`filter`/`reduce`/`find`/`some`/`every`, chaining, basic function composition | Planned |

## C — Objects, arrays & immutability

| # | Lesson | Covers | Status |
|---|---|---|---|
| 06 | Objects & arrays in depth | reference vs value semantics, shallow vs deep copy, immutable update patterns | Planned |
| 07 | Classes & prototypes (brief) | `class`, `extends`/`super`, prototype chain — enough to read code, not a focus | Planned |

## D — Asynchronous JavaScript

| # | Lesson | Covers | Status |
|---|---|---|---|
| 08 | Promises | creating/chaining, `Promise.all`/`allSettled`/`race`, error propagation | Planned |
| 09 | Async/await | syntax, try/catch with async, sequential vs parallel awaits | Planned |
| 10 | The event loop & timing | microtasks vs macrotasks, why it matters for render/effect timing | Planned |

## E — Modules & tooling

| # | Lesson | Covers | Status |
|---|---|---|---|
| 11 | Modules: ESM vs CommonJS | `import`/`export` vs `require`/`module.exports`, `.mjs` vs `.cjs`, `package.json` `"type"`, interop gotchas | Planned |
| 12 | Package management basics | `package.json`, dependencies vs devDependencies, semver, lockfiles | Planned |

## F — Testing

| # | Lesson | Covers | Status |
|---|---|---|---|
| 13 | Unit testing fundamentals | test runner basics, `describe`/`it`/`expect`, testing pure functions | Planned |
| 14 | Testing async code & mocks | mocking functions/modules, spies, testing promises and async functions | Planned |

## G — Rounding out & bridging to React

| # | Lesson | Covers | Status |
|---|---|---|---|
| 15 | Iterators & generators (brief) | `for...of`, the iterable protocol, generator basics | Planned |
| 16 | JSON & shaping data | `JSON.parse`/`stringify`, reshaping API responses for UI use | Planned |
| 17 | Error handling patterns | custom `Error` subclasses, try/catch boundaries, why this matters for error boundaries later | Planned |
| 18 | Recap: JS patterns that show up constantly in React | ties the above together — controlled inputs (destructuring + events), list rendering (`map` + key), state updates (spread/immutability), effects (async closures) | Planned |

## Notes / open questions

- Test runner: leaning towards **Vitest** (fast, ESM-native, the default pairing
  for Vite-based React apps today) over Jest. Can revisit if you'd rather match
  a specific project's existing setup.
- Lesson 11 (ESM vs CJS) will need its own `package.json`/file-extension setup
  distinct from the rest of the repo, since the root is ESM by default.
- Classes (07) are marked lower-priority — most modern React code is
  function-based — but included since you'll still meet class syntax reading
  other code/libraries.
- TypeScript isn't in this list since you asked for JavaScript specifically;
  flag if you want a TS-flavoured detour later.
