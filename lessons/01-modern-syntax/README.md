# Lesson 01 — Modern syntax essentials

Five small things, each one common enough that you'll see it in almost every
file of a React codebase.

## Closures

A closure is what you get when a function "remembers" variables from the
scope it was created in, even after that outer scope has finished running:

```js
function makeCounter() {
  let count = 0;
  return function increment() {
    count += 1;
    return count;
  };
}

const counter = makeCounter();
counter(); // 1
counter(); // 2
counter(); // 3
```

`makeCounter` runs once and returns. Normally its local variable `count`
would disappear at that point — there's nothing left calling `makeCounter`,
so nothing should still need `count`. But `increment` is still around, and it
*closes over* `count`: it keeps a live reference to that exact variable, not
a snapshot of its value. Every time you call `counter()`, it reads and
updates the same `count` that only `increment` can see. Call `makeCounter()`
again and you get a brand new, independent `count` — each closure has its
own.

This is the mechanism behind the `var`/`let` loop example below: each arrow
function `() => i` is a closure over `i`, and the bug comes down to whether
each iteration got its *own* `i` to close over, or whether they all closed
over the *same* one.

**Where this shows up in React**: this is exactly how `useState` works —
the setter function you get back closes over the specific piece of state
it updates. Any function you return from a custom hook, or define inside a
component to use later (an event handler, a callback passed to a child), is
a closure over that render's props and state.

## `let` / `const`, and why `var` causes trouble

`let` and `const` are **block-scoped** — they exist only from their
declaration down to the next closing `}`, whatever kind of block that is:
`if`, `for`, `while`, or even a bare `{ }` with nothing else around it.

`var` ignores blocks entirely. It's **function-scoped** — a `var` declared
anywhere inside a function belongs to the *whole function*, from the moment
it starts running to the moment it returns, no matter how deeply nested
inside `if`s or loops the declaration is. If it's not inside a function at
all, it lives for as long as the whole script does. `var` only ever falls
out of scope at a function boundary — never at a block boundary:

```js
function example() {
  if (true) {
    var x = "declared inside the if block";
  }
  console.log(x); // "declared inside the if block" — still visible, the if already closed

  for (var i = 0; i < 3; i++) {}
  console.log(i); // 3 — also still visible, the loop already finished

  return "done";
}
// x and i don't exist out here — they were only ever scoped to `example`,
// and it has now returned.
```

Compare that to `let`, which respects the block:

```js
function example() {
  if (true) {
    let x = "declared inside the if block";
  }
  console.log(x); // ReferenceError: x is not defined
}
```

Now the loop bug makes more sense as a scoping problem rather than a magic
trick: `var i` is one single variable, scoped to the whole function, that
happens to get mutated three times. There's only ever one `i` for every
closure to capture. `let` gets special treatment in `for` loops specifically
— the spec gives each iteration its own fresh `i` — so each closure captures
a different one:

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
