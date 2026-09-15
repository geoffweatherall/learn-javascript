# Lesson 01 — Modern syntax essentials

Four small things, each one common enough that you'll see it in almost every
file of a React codebase.

## `let` / `const`, and why `var` causes trouble

`let` and `const` are block-scoped — they only exist inside the `{ }` they're
declared in. `var` is function-scoped, which means it *leaks out* of blocks
like `for` and `if`. That leads to a classic bug:

```js
const fns = [];
for (var i = 0; i < 3; i++) {
  fns.push(() => i);
}
fns.map((fn) => fn()); // [3, 3, 3] — surprising!
```

Every closure captured the *same* `i`, because `var i` is really one variable
shared across all three loop iterations. Swap `var` for `let` and each
iteration gets its own `i`, so the closures each capture a different value:

```js
const fns = [];
for (let i = 0; i < 3; i++) {
  fns.push(() => i);
}
fns.map((fn) => fn()); // [0, 1, 2]
```

Rule of thumb: use `const` by default, `let` when you need to reassign, and
avoid `var` entirely in new code.

**Where this shows up in React**: this exact loop-closure trap bites people
inside `useEffect`, event handler setup, and anywhere you build an array of
callbacks (e.g. one `onClick` per list item).

## Template literals

Backticks let you embed expressions directly in a string with `${...}`,
and write multi-line strings without `\n` concatenation:

```js
const name = "Ada";
`Hello, ${name}!`;           // "Hello, Ada!"
`${1 + 1} is two`;           // "2 is two"
```

**Where this shows up in React**: building `className` strings conditionally,
constructing URLs/keys, and formatting text for display.

## Arrow functions vs `function`

Two ways to write a function:

```js
function square(n) { return n * n; }
const square = (n) => n * n;      // same thing, "implicit return" — no braces, no `return`
const square = (n) => { return n * n; }; // with braces, `return` is required again
```

Arrow functions with a single expression body don't need `{ }` or `return` —
the expression's value is returned automatically. As soon as you add `{ }`,
it becomes a normal function body and needs an explicit `return`.

There *is* an important difference between arrow functions and `function` —
how they handle `this` — but that's its own lesson (04). For now, treat them
as interchangeable ways to write a function.

**Where this shows up in React**: arrow functions are the default style for
event handlers, callbacks passed to `map`/`filter`, and most function
components themselves (`const Button = () => <button />`).

## Default parameters

A parameter can declare its own fallback value, used only when the caller
passes `undefined` (or omits the argument entirely):

```js
function withUnit(value, unit = "px") {
  return `${value}${unit}`;
}
withUnit(10);        // "10px"
withUnit(10, "%");   // "10%"
```

**Where this shows up in React**: giving component props sensible defaults
without a separate `if (unit === undefined)` check, e.g.
`function Button({ variant = "primary" }) { ... }`.

## Your turn

Open [`exercise.js`](./exercise.js) and implement the four functions —
each one has a comment describing what it should do. `makeCounters` is
already "implemented" but has the `var`/`let` bug from above; you only need
to change one keyword to fix it.

Run the tests as you go:

```bash
npm run test:watch
```

(or `npm test` for a single run). All four tests passing means you're done —
let me know and I'll take a look at your solution.
