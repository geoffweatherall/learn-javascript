# Lesson 18 — Recap: JS patterns that show up constantly in React

No new syntax this time — this lesson connects lessons 01–17 into the
handful of patterns you'll actually see, over and over, once you start
writing React. Nothing here is React-specific yet; it's the plain-JS
mechanics underneath four things you'll recognize immediately once you get
there.

## Controlled inputs = destructuring + an event handler closure

```js
// No React here — this is the shape, not the library:
function handleChange(event, setState) {
  const { name, value } = event.target; // destructuring (lesson 02)
  setState((prev) => ({ ...prev, [name]: value })); // spread + computed key (lessons 02, 06)
}
```

Reading a form field's new value out of an event object is destructuring.
Updating state with everything unchanged except one field is the same
object-spread immutable-update pattern from lesson 06. `[name]` — a
*computed* property key — lets one handler update whichever field fired the
event, rather than writing one handler per field.

## List rendering = `.map` + closures per item

```js
const rows = users.map((user) => makeRow(user)); // lesson 05's .map
```

Each call to `makeRow` (or, in real React, rendering a `<Row user={user}
/>`) is its own function call, so anything defined inside it — an
`onClick` handler closing over that specific `user` — is its own closure
over that specific item (lesson 01/04). This is exactly why per-row
callbacks each "know" which row they belong to without any extra wiring:
closures, not magic.

## State updates = immutability, always

Every state update pattern you've practiced — spread to copy-with-changes
(lesson 02/06), `.filter`/`.map` instead of `.splice`/mutating index
assignment (lesson 06) — exists for one reason: a new *reference* is how
change gets noticed. This single idea (lesson 06's reference-vs-value
distinction) is the reason `===` shows up so often behind the scenes in UI
frameworks, and why "just mutate it, it's faster" is a trap in this
context specifically.

## Effects = async closures + cleanup

```js
function setupSubscription(id, onData) {
  const controller = new AbortController();
  fetchData(id, { signal: controller.signal }) // promise (lesson 08), await (lesson 09)
    .then(onData)
    .catch((error) => {
      if (error.name !== "AbortError") throw error; // selective catch (lesson 17)
    });
  return () => controller.abort(); // cleanup closure (lesson 04) — closes over `controller`
}
```

The returned cleanup function is a closure over `controller`, the same
mechanism as lesson 04's `createStack` closing over `items`. The
`AbortController`/cleanup pattern itself is what a React effect's cleanup
function exists to trigger — cancel or ignore work from a *previous* render
before starting the next one, so a slow, now-stale request doesn't
overwrite fresher data when it finally resolves.

## Putting it together: a tiny store

The exercise below builds a minimal state container — `getState`,
`setState`, `subscribe` — using nothing but the patterns above: a closure
for private state (lesson 04), spread for immutable merges (lesson 02/06),
and an array of listener functions notified via `.forEach` (lesson 05).
This is, structurally, what `useState` and libraries like Redux/Zustand are
doing underneath their public APIs — you now have every piece needed to
understand how.

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement `createStore`. Run
`npm run test:watch -- lessons/18-recap-react-patterns` and work until all tests are green — this one pulls
together closures, spread, and array methods in a single function, so
expect it to take a bit longer than earlier exercises.
