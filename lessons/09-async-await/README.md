# Lesson 09 — Async/await

`async`/`await` is syntax on top of promises (lesson 08) — it doesn't
replace them, it lets you write promise-based code that *looks*
synchronous, top to bottom, instead of a `.then()` chain.

## The basics

Marking a function `async` makes it always return a promise, and unlocks
`await` inside it:

```js
async function getUserName(id) {
  const user = await fetchUser(id); // pauses here until the promise settles,
  return user.name;                  // then continues with the resolved value
}

getUserName(1).then((name) => console.log(name)); // still a promise from outside
```

`await` only pauses the `async` function itself, not the rest of the
program — everything else keeps running while it waits (see lesson 10 for
exactly how).

## `try`/`catch` instead of `.catch`

A rejected `await`ed promise throws, so you handle it with an ordinary
`try`/`catch`:

```js
async function getUserName(id) {
  try {
    const user = await fetchUser(id);
    return user.name;
  } catch (error) {
    console.error("failed to load user:", error);
    return "Unknown";
  }
}
```

## Sequential vs parallel `await`

This is the mistake almost everyone makes at least once. Awaiting one call
at a time makes them run **sequentially**, even when they don't depend on
each other:

```js
// Slow: waits for user before even starting to fetch posts.
const user = await fetchUser(1);
const posts = await fetchPosts(1);
```

Start both promises first, *then* await them, to run them **in parallel**:

```js
// Fast: both requests are in flight at the same time.
const userPromise = fetchUser(1);
const postsPromise = fetchPosts(1);
const user = await userPromise;
const posts = await postsPromise;

// Equivalent, and the more common way to write it:
const [user, posts] = await Promise.all([fetchUser(1), fetchPosts(1)]);
```

The rule: only await sequentially when the second call actually needs the
first call's result. Otherwise, kick everything off first.

**Where this shows up in React**: this exact sequential-vs-parallel mistake
shows up inside `useEffect` data-fetching code constantly — two independent
`await`s written one after another for no reason, doubling the loading
time. It also explains why an event handler can be `async` directly —
`async function handleSubmit() { await saveForm(); }` — with no special
React API needed; it's just an ordinary async function.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**No direct built-in equivalent — until virtual threads.** Java historically
has nothing quite like `async`/`await`, because Java's default story is
"just block a thread; threads are what you have plenty of" — a
`CompletableFuture` chain (`.thenApply`/`.thenCompose`) is the closest
analogue, but it's still callback-chain shaped, not sequential-looking code.
Project Loom's virtual threads (mainstream since Java 21) get you back to
`Thread.sleep`-style *blocking* code that's cheap because the virtual thread
parks instead of occupying an OS thread — a different mechanism producing a
similar *readability* win to `async`/`await`, but Java's version really does
block that (virtual) thread, where JS's `await` yields the single real
thread back to the event loop entirely (lesson 10).

**If you know Kotlin: `suspend fun` is the much closer match.** Kotlin
coroutines' `suspend`/`await` are directly modeled on the same idea as JS's
— a function that can pause without blocking the underlying thread, resumed
later. If you've written Kotlin coroutines, `async`/`await` here will feel
almost identical conceptually.

**`try`/`catch` around `await` vs Java's checked exceptions.** Java
distinguishes checked exceptions (declared with `throws`, the compiler
forces you to handle or propagate them) from unchecked ones. JS has no such
distinction at all — every `throw`, including a rejected `await`, is
"unchecked": nothing forces you to `try`/`catch` it, and an unhandled
rejection just crashes (Node) or logs a warning (browser) at runtime rather
than failing to compile. Lesson 17 covers this in more depth.

**A forgotten `await` doesn't error — it just gives you a `Promise`
object.** This has no good Java analogue since Java has no bare "unwrapped
future" pitfall this exact shape; it's closer to forgetting to call
`.get()`/`.join()` on a `Future` and printing the `Future` object itself
instead of its value:

```js
async function getName() { return "Ada"; }
const name = getName();      // name is a Promise, NOT "Ada" — easy to miss
console.log(name);           // Promise { "Ada" }
const name2 = await getName(); // "Ada"
```

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement each function. Run
`npm run test:watch -- lessons/09-async-await` and work until all tests are green.
