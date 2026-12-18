# Lesson 08 — Promises

A `Promise` represents a value that isn't available yet, but will be
eventually — either successfully (**resolved**) or unsuccessfully
(**rejected**). It's the foundation `async`/`await` (lesson 09) is built on
top of, so it's worth seeing the raw form first.

## Creating one

```js
function delay(ms, value) {
  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(value), ms);
  });
}

delay(100, "done").then((value) => console.log(value)); // logs "done" after 100ms
```

The executor function you pass to `new Promise` runs immediately and
synchronously; it calls `resolve(value)` or `reject(error)` — usually later,
from a callback — exactly once. Everything downstream reacts to whichever
one happens.

## Chaining with `.then`

```js
fetchUser(1)
  .then((user) => fetchPosts(user.id)) // returning a promise here chains it
  .then((posts) => console.log(posts))
  .catch((error) => console.error("something failed:", error));
```

Each `.then` returns a **new** promise, so you can chain as many as you
need. If a `.then` callback returns a promise, the chain waits for it before
continuing — that's what lets `fetchPosts(user.id)`'s result flow into the
next `.then` rather than getting a promise-of-a-promise.

## Error propagation

A rejection skips every `.then` in the chain until it hits a `.catch` (or
another `.then` that supplies a second, error-handling argument). One
`.catch` at the end covers the whole chain:

```js
step1()
  .then(step2)
  .then(step3) // if step2 rejects, step3 never runs
  .catch((error) => handleError(error)); // catches a rejection from any step above
```

## `Promise.all`, `allSettled`, `race`

```js
// Wait for all to succeed; rejects immediately if any one rejects.
const [user, posts] = await Promise.all([fetchUser(1), fetchPosts(1)]);

// Wait for all to finish, success or failure, and get every outcome.
const results = await Promise.allSettled([fetchUser(1), fetchUser(999)]);
// [{ status: "fulfilled", value: ... }, { status: "rejected", reason: ... }]

// Resolve/reject as soon as the FIRST one settles, ignore the rest.
const fastest = await Promise.race([fetchFromCache(), fetchFromNetwork()]);
```

Use `Promise.all` when every result is required and one failure should fail
the whole thing; use `allSettled` when you want to know the outcome of each
independently, failures included.

**Where this shows up in React**: any data fetch — `fetch()` itself returns
a promise. Loading multiple independent pieces of data before rendering
typically uses `Promise.all` so they resolve together rather than one
`await` at a time.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**`Promise` ≈ `CompletableFuture`.** The mapping is close:
`promise.then(fn)` ≈ `future.thenApply(fn)` (transform the value) or
`.thenCompose(fn)` (when `fn` itself returns another future/promise — JS's
`.then` does both jobs depending on what you return, Java splits them into
two methods). `Promise.all` ≈ `CompletableFuture.allOf` (though `allOf`
returns `CompletableFuture<Void>` — you still have to `.join()` each future
individually to get its value, where `Promise.all` hands you an array of
resolved values directly). `Promise.race` ≈ `CompletableFuture.anyOf`.
There's no direct built-in equivalent to `allSettled` in the standard
library; you'd typically wrap each future in a try/catch inside
`handle()`/`exceptionally()` to get the same "tell me every outcome" result.

**The big structural difference: no threads involved.** A
`CompletableFuture` is often backed by a real thread from a thread pool —
genuine parallel execution. A JS `Promise` never runs your code on another
thread; JS is single-threaded (lesson 10 covers exactly what that means).
`Promise.all([a(), b()])` looks parallel but is really: kick off `a()` and
`b()` (each hands control back at its first `await`/async boundary, e.g. a
network call), and the runtime interleaves whichever is ready to make
progress next — concurrency without parallelism. This matters practically:
CPU-heavy work doesn't get faster by wrapping it in promises, only I/O-bound
waiting does.

**A promise is always already "in flight" once created; Java's `Future` can
be lazier.** `new Promise((resolve) => {...})` — the executor runs
synchronously, right then, not when someone calls `.then`. This is closer to
`CompletableFuture.supplyAsync(...)` (starts immediately) than to something
like an unstarted `Callable`.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement each function. Run
`npm run test:watch -- lessons/08-promises` and work until all tests are green.
