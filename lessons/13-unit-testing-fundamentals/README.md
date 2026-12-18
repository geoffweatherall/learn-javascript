# Lesson 13 — Unit testing fundamentals

You've been running tests since lesson 01 without this lesson explaining
the anatomy — time to make that explicit.

## `describe`/`it`/`expect`

```js
import { describe, it, expect } from "vitest";

describe("add", () => {
  it("adds two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  });

  it("handles negative numbers", () => {
    expect(add(-2, -3)).toBe(-5);
  });
});
```

- **`describe`** groups related tests — purely organizational, shows up in
  the test output as a heading.
- **`it`** (equivalently `test`) is one individual test case — a name plus a
  function containing the actual check(s).
- **`expect(actual)`** starts an assertion, chained with a "matcher" like
  `.toBe(expected)` that describes what should be true.

## Common matchers

```js
expect(2 + 2).toBe(4);                    // === comparison
expect({ a: 1 }).toEqual({ a: 1 });       // deep equality (toBe would fail — different references)
expect([1, 2, 3]).toContain(2);
expect(value).toBeUndefined();
expect(value).toBeNull();
expect(fn).toThrow();                     // fn must be a function that throws when called
expect(fn).toThrow("specific message");
expect(promise).resolves.toBe(5);         // for promises — see lesson 14
expect(promise).rejects.toThrow();
```

`.toBe` vs `.toEqual` trips people up at first: it's exactly lesson 06's
reference-vs-value distinction. Two separately-built objects with identical
contents are never `===` to each other, so `.toBe` fails on them —
`.toEqual` checks the contents recursively instead.

## `beforeEach`/`afterEach`

Run setup/teardown code around every test in a `describe` block, so each
test starts from the same known state instead of repeating setup:

```js
describe("Stack", () => {
  let stack;

  beforeEach(() => {
    stack = createStack(); // fresh stack before every single test below
  });

  it("starts empty", () => {
    expect(stack.size()).toBe(0);
  });

  it("grows on push", () => {
    stack.push(1);
    expect(stack.size()).toBe(1);
  });
});
```

## Table-driven tests with `it.each`

When the same test logic needs to run against several input/output pairs,
`it.each` avoids copy-pasting the test body:

```js
it.each([
  [1, 1, 2],
  [2, 3, 5],
  [-1, 1, 0],
])("add(%i, %i) -> %i", (a, b, expected) => {
  expect(add(a, b)).toBe(expected);
});
```

This runs as three separate, individually-reported test cases, not one
loop inside a single test — a failure tells you exactly which row failed.

## What makes a good unit test

- **Test behavior, not implementation.** Assert on what a function returns
  or does, not on private internal details that could change without the
  externally-visible behavior changing.
- **One logical thing per `it`.** Several unrelated assertions crammed into
  one test make failures harder to diagnose — which one broke?
- **Pure functions are the easiest thing to test well** — same input,
  same output, no setup, no mocking. Lesson 14 covers what to do once a
  function *isn't* pure (it does I/O, reads the clock, etc.).

**Where this shows up in React**: this project uses Vitest specifically
because it's the standard pairing for Vite-based React apps, and the same
`describe`/`it`/`expect` API is what you'd use with React Testing Library
to test components — the difference there is mostly *what* you're asserting
on (rendered DOM output) rather than the testing API itself.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**`describe`/`it`/`expect` ≈ JUnit's `@Test` + `assertEquals`/AssertJ.**
Conceptually identical roles: name a test, run code, assert an outcome.
Structurally different: JUnit organizes tests as methods on a class
(`@Test void addsTwoPositiveNumbers() { ... }`), where a test's name *is*
a method name (so, restricted to valid identifier characters); Vitest
organizes tests as nested function calls, and a test's name is just a
string — full sentences, punctuation, anything.

**`beforeEach`/`afterEach` ≈ JUnit's `@BeforeEach`/`@AfterEach`.** Same
job, same scoping rules (applies to every test in the enclosing group).
Vitest's version is a plain function call inside the `describe` block
rather than an annotated method.

**`.toBe` vs `.toEqual` ≈ Java's `assertSame` vs `assertEquals`.** Almost
exactly the same split — `assertSame` checks reference identity,
`assertEquals` calls `.equals()`. The difference: Java's `assertEquals`
relies on the class actually implementing a sensible `.equals()` (a
record, or a class that overrides it) — for a plain class without one,
`assertEquals` silently falls back to reference equality, same as
`assertSame`. Vitest's `.toEqual` always does a structural, recursive
comparison for plain objects/arrays, with no equivalent opt-in step
required.

**`it.each` ≈ JUnit's `@ParameterizedTest` + `@CsvSource`/`@MethodSource`.**
Same motivation (one test body, many input rows, each reported
individually) — Vitest's version is just a plain array of arrays rather
than a separate annotation-driven data source mechanism.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement each function — the
twist this time is that [`exercise.test.js`](./exercise.test.js) is
already fully written using the patterns above (`beforeEach`, `it.each`),
so read it *first* to see them in a real test file before you start.

Run `npm run test:watch -- lessons/13-unit-testing-fundamentals` and work until all tests are green.
