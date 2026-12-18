# Lesson 05 — Higher-order functions & array methods

A "higher-order function" just means a function that takes another function
as an argument (or returns one). `map`, `filter`, and `reduce` are the three
you'll use constantly — they all live directly on `Array.prototype`, so they
chain straight off any array with no setup.

## `map` — transform each element

Returns a **new** array, same length, with each element transformed:

```js
const prices = [10, 20, 30];
const withTax = prices.map((price) => price * 1.15);
// [11.5, 23, 34.5] — prices itself is untouched
```

## `filter` — keep some elements

Returns a **new** array containing only the elements where the callback
returned truthy:

```js
const numbers = [1, 2, 3, 4, 5];
const evens = numbers.filter((n) => n % 2 === 0);
// [2, 4]
```

## `reduce` — combine into one value

Walks the array left to right, carrying an "accumulator" through each step:

```js
const numbers = [1, 2, 3, 4];
const total = numbers.reduce((acc, n) => acc + n, 0);
// 0 -> 1 -> 3 -> 6 -> 10

const byParity = numbers.reduce((acc, n) => {
  const key = n % 2 === 0 ? "even" : "odd";
  acc[key].push(n);
  return acc;
}, { even: [], odd: [] });
// { even: [2, 4], odd: [1, 3] }
```

`reduce` is the general case — `map` and `filter` (and `sum`, `groupBy`,
flattening, etc.) can all be written *in terms of* `reduce` — but reach for
the more specific method when one fits; it reads better.

## Chaining

Since each of these returns a new array, you can chain them directly:

```js
const total = [1, 2, 3, 4, 5]
  .filter((n) => n % 2 === 0)
  .map((n) => n * 10)
  .reduce((sum, n) => sum + n, 0);
// [2, 4] -> [20, 40] -> 60
```

## The other common ones: `find`, `some`, `every`

```js
const users = [{ id: 1, active: false }, { id: 2, active: true }];

users.find((u) => u.active);   // the first matching element, or undefined
users.some((u) => u.active);   // true if at least one matches
users.every((u) => u.active);  // true only if all match
```

**Where this shows up in React**: `array.map(item => <Row key={item.id} {...item} />)`
is how you render a list — it's not a special JSX feature, it's exactly this
`map`, producing an array of elements that JSX knows how to render. `filter`
is the standard way to derive a visible subset from a full list (e.g. a
search box narrowing results) without mutating the original array — which
matters for the same immutability-and-re-render reason as lesson 02's
object spread.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**These are Java's Stream API, minus the ceremony.** `list.stream().map(...).filter(...).reduce(...)`
is the direct Java equivalent — same three operations, same names even.
The differences are mostly about *when* things run and how you get there:

- **No `.stream()`/`.collect()` bookends.** `array.map(...)` is itself an
  array; there's no separate stream type to enter and exit, and therefore
  no `Collectors.toList()` step — `map`/`filter` already give you back a
  plain array.
- **Eager, not lazy.** Java streams build up a pipeline and only actually
  run when a terminal operation (`collect`, `reduce`, `forEach`, ...) is
  called — nothing happens element-by-element until then. Each JS array
  method runs to completion and allocates its result array immediately;
  `.filter(...).map(...)` makes two full passes and one intermediate array,
  not one fused pass. This rarely matters until an array gets large, at
  which point it's worth knowing.
- **No parallel version.** Java has `.parallelStream()`. JS arrays don't —
  everything here runs on the single main thread (see lesson 10).
- **`reduce`'s argument order is flipped from `Stream.reduce`.** JS:
  `(accumulator, currentValue) => ...`, initial value as the *second*
  argument to `reduce`. Java's three-arg `reduce(identity, accumulator,
  combiner)` also needs a `combiner` because it might run in parallel; JS
  never does, so there's nothing to combine — just accumulator and value.

**`find`/`some`/`every` line up with `findFirst`/`anyMatch`/`allMatch`.**
Same short-circuiting behavior — `some`/`every` stop as soon as the answer
is known, `find` stops at the first match — just returning a plain value
(or `undefined`) instead of an `Optional`.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement each function. Run
`npm run test:watch -- lessons/05-higher-order-functions` and work until all tests are green.
