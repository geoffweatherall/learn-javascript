# Lesson 15 — Iterators & generators (brief)

## `for...of` and the iterable protocol

`for...of` works on anything **iterable** — arrays, strings, `Map`s,
`Set`s, and anything else that implements the iterable protocol:

```js
for (const n of [1, 2, 3]) console.log(n); // 1, 2, 3
for (const ch of "hi") console.log(ch);     // "h", "i"
```

"Iterable" has a precise meaning: an object with a method named
`Symbol.iterator` that returns an **iterator** — an object with a `.next()`
method that returns `{ value, done }` each time it's called:

```js
const arr = [10, 20];
const iterator = arr[Symbol.iterator]();
iterator.next(); // { value: 10, done: false }
iterator.next(); // { value: 20, done: false }
iterator.next(); // { value: undefined, done: true }
```

`for...of` is just syntax that repeatedly calls `.next()` for you until
`done` is `true`. You can make your own objects work with `for...of` by
implementing `Symbol.iterator` yourself.

## Generators — the easy way to write an iterator

Writing `Symbol.iterator` by hand (tracking `.next()` state manually) is
tedious. A **generator function** (`function*`) does it for you: calling it
doesn't run the body — it returns an iterator, and the body only advances
up to the next `yield` each time `.next()` is called:

```js
function* countTo(n) {
  for (let i = 1; i <= n; i++) {
    yield i;
  }
}

for (const n of countTo(3)) console.log(n); // 1, 2, 3

const iterator = countTo(2);
iterator.next(); // { value: 1, done: false }
iterator.next(); // { value: 2, done: false }
iterator.next(); // { value: undefined, done: true }
```

Each `yield` pauses the function exactly where it is — local variables,
loop position, everything — and resumes from that exact point on the next
`.next()` call. This makes generators a natural fit for producing
**lazy, potentially-infinite sequences** — nothing after the current
`yield` runs until someone actually asks for the next value:

```js
function* naturals() {
  let n = 1;
  while (true) {
    yield n++;
  }
}

const iterator = naturals();
iterator.next().value; // 1
iterator.next().value; // 2
// this would loop forever with a plain array/for-loop — never actually
// tries to build an infinite array, because values are produced one at a
// time, on demand
```

A regular array method (`map`, `filter`, ...) can't do this — it needs a
complete, already-built array to work on.

**Where this shows up in React**: less central than earlier lessons — but
`for...of` shows up wherever you iterate `Map`/`Set` (both common for
lookup tables/dedup logic), and generators occasionally appear inside
custom hooks or utility code that needs to produce a sequence of values
lazily (paginated data, step-by-step wizards).

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**The iterable protocol ≈ Java's `Iterable`/`Iterator` interfaces.** This
is a near-exact match, not just a loose analogy: JS's `Symbol.iterator`
method returning an object with `.next()` is structurally the same contract
as Java's `Iterable<T>.iterator()` returning an `Iterator<T>` with
`hasNext()`/`next()`. `for...of` in JS is `for (T item : iterable)` in
Java — both are sugar over the same manual `.next()`-calling loop, and both
work automatically on any type implementing the protocol/interface.

**Generators have no equivalent in standard Java — this is the real gap.**
Java has nothing built into the language like `function*`/`yield`. The
closest you'd get pre-Loom is manually implementing `Iterator` by hand,
tracking "where you are" in fields on the class yourself (exactly the
tedious approach generators exist to avoid) — or reaching for a library.
If you know **Kotlin**, its `sequence { yield(...) }` builder is directly
modeled on this same idea and will feel immediately familiar. **C#**'s
`yield return` is an even closer match, if you've touched that.

**Laziness itself does have a Java parallel: streams.** A Java `Stream` is
lazy in a similar spirit — nothing runs until a terminal operation pulls
values through — but a generator is a much more general, lower-level tool:
you write arbitrary step-by-step logic with `yield` anywhere in the
function body (loops, conditionals, recursion), rather than composing
prebuilt operations like `map`/`filter` on top of a source.

</details>

## Your turn

Open [`exercise.js`](./exercise.js) and implement each function. Run
`npm run test:watch` and work until all tests are green.
