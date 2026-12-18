# Lesson 04 — Functions, closures & `this`

Lesson 01 introduced closures. This lesson covers `this` — the thing that
actually differs between arrow functions and regular functions — plus a
couple more closure patterns you'll use constantly.

## `this` is determined by *how a function is called*, not where it's defined

In a regular `function`, `this` isn't fixed at definition time — it's set
fresh every time the function is *called*, based on what's to the left of
the dot at the call site:

```js
const counter = {
  count: 0,
  increment: function () {
    this.count += 1;
    return this.count;
  },
};

counter.increment(); // this === counter, because we called it as counter.increment()

const detached = counter.increment;
detached(); // this is undefined (in strict mode / ESM) — we called it with no receiver!
             // TypeError: Cannot read properties of undefined
```

Same function, two different call styles, two different values of `this`.
This is the single biggest `this` surprise coming from most other
mainstream languages: it's not "the object this method lives on," it's
"whatever's left of the dot when you called it" — or `undefined`/the global
object if there's no dot at all.

## Arrow functions don't have their own `this`

An arrow function doesn't set `this` based on how it's called — it simply
uses whatever `this` was in the surrounding scope where it was *written*,
permanently, like any other closed-over variable:

```js
const counter = {
  count: 0,
  incrementLater: function () {
    setTimeout(() => {
      this.count += 1; // `this` here is counter's `this` — captured from
      console.log(this.count); // the enclosing incrementLater call
    }, 100);
  },
};
counter.incrementLater(); // logs 1
```

If `incrementLater` used a regular `function` for the callback instead of an
arrow, `this` inside it would be `undefined` when `setTimeout` eventually
calls it — because at *that* call site, there's no object to the left of a
dot. This exact bug — "regular function callback loses `this`" — is the
reason arrow functions are the default choice for callbacks today.

**Where this shows up in React**: class components (older React code you may
still encounter) needed event handlers manually bound in the constructor —
`this.handleClick = this.handleClick.bind(this)` — specifically to work
around a regular method losing its `this` when passed as a callback
(`<button onClick={this.handleClick}>` calls it with no receiver). Modern
function components sidestep the whole problem: an arrow function defined
inside a component body just closes over the component's local variables
directly, no `this` involved at all.

## Closures as private state

Lesson 01's `makeCounter` example is the general pattern: a function returns
another function (or an object of functions) that closes over local
variables, giving you state that's only reachable through the API you chose
to expose:

```js
function createStack() {
  const items = [];
  return {
    push: (item) => items.push(item),
    pop: () => items.pop(),
    size: () => items.length,
  };
}

const stack = createStack();
stack.push(1);
stack.push(2);
stack.size(); // 2
// there's no way to reach `items` directly from outside — it's not
// assigned to any property, just closed over by the three functions
```

**Where this shows up in React**: this is precisely the shape of a custom
hook — `useCounter()` returns functions that close over state living inside
the hook, and the component using it can't reach that state except through
what the hook returns.

## Advanced closures: the pattern behind React's render model

This section is deliberately framework-free — no JSX, no `useState` — but
it's the exact mechanism behind the React behavior you'll meet constantly
once you get there, so it's worth understanding at the plain-JS level
first.

### Every render is just another function call

A React function component is, mechanically, nothing more than a function
that gets *called again* every time the UI needs to update. Nothing carries
over between calls automatically — every `const`, every function you define
inside the body, is created **fresh, from scratch**, on every single call.
You can simulate this with no React at all:

```js
// Stand-in for "one React render": each call to `render` is one render
// pass. It returns a handler — standing in for an event handler defined
// inside a component body — that closes over `count` as it was during
// THIS call, exactly like lesson 01's makeCounter closing over `count`.
function render(count) {
  return function handleClick() {
    setTimeout(() => console.log(`count was ${count}`), 1000);
  };
}

const handlerFromRenderZero = render(0);
const handlerFromRenderOne = render(1);

handlerFromRenderZero(); // logs "count was 0" — a second from now, still 0
handlerFromRenderOne();  // logs "count was 1"
```

Each call to `render` gets its **own** `count` binding — not a shared
variable that later calls overwrite. This is the identical mechanism to
lesson 01's `let i` inside a `for` loop: a fresh binding per iteration
(there, per loop pass; here, per call) means every closure created during
that pass/call keeps seeing *its own* value forever, regardless of what
later passes/calls do.

### Why React deliberately works this way

The alternative would be some form of shared, mutable state that every
render reads from live — closer to old-style class components'
`this.state`, where an async callback reading `this.state` later could see
a value that had already changed underneath it, because there was only ever
one mutable `this` shared across time. Instead, each render captures an
**immutable snapshot**: the props/state values passed into that particular
call never change again, no matter what happens afterward, so any code you
write for "this render" behaves exactly as you read it, forever — no
defensive copying, no "wait, did this change while I was waiting?" bugs.

The cost is the flip side of the same coin: you can't get a closure to see
a *new* value by mutating something in place — the only way to make new
values visible is for React to call your component function again (a
re-render), producing a brand new closure with a new binding. This is why
state "updates" always create a new value rather than mutating the old one
in place (lesson 06) — it fits the same fresh-binding-per-call model.

### The classic mistake: the stale closure

A closure that's created once but expected to keep seeing *later* values
will instead be stuck with whatever it captured at creation time — a
**stale closure**:

```js
function subscribeOnce(count) {
  // Imagine this setup code only ever runs once — e.g. it was wired up
  // outside of anything that reruns it when `count` changes.
  document.addEventListener("click", () => {
    console.log(`count is ${count}`); // permanently the value from THAT ONE call
  });
}
```

No matter how many times the surrounding `count` changes afterward, this
listener keeps reporting whatever it saw the one time `subscribeOnce` ran.
This is the plain-JS version of one of the most common React bugs: an
effect or callback set up once (e.g. with an empty dependency list) that
keeps referencing an outdated prop/state value forever, because nothing
ever recreated it. The fix, conceptually, is always the same: recreate the
closure whenever the values it depends on change, rather than creating it
once and hoping it stays current.

### The escape hatch: closing over a mutable box, not a value

Sometimes you genuinely want a callback to always see the **current**
value, no matter which call created it. You can't get that by closing over
a plain value directly — each call's binding is separate, by design (that's
the whole point above). But you *can* get it by closing over a reference to
a shared, mutable **object**, and mutating a field on that object in place:

```js
const box = { current: 0 };
function makeGetter() {
  return () => box.current; // closes over `box` itself, not today's value
}

const getter = makeGetter();
box.current = 5;
getter(); // 5 — sees the live value, because `box` (the object reference)
          // never changed; only a property on it did
```

This is the exact mechanism behind a React ref: a single, stable, mutable
container that every render's closures share a reference to (the *same*
object, every render), deliberately opting out of the fresh-snapshot-per-render
behavior that state gives you on purpose.

### Mistakes to watch for

- **Reading a snapshot value inside a delayed callback (`setTimeout`, a
  promise, an event listener) and expecting it to reflect a later update.**
  It won't — unless what you closed over is a mutable box (like `box`
  above), not the value itself.
- **Setting up a closure-based callback exactly once**, when what's actually
  needed is a version that gets recreated whenever the values it depends on
  change.
- **Assuming all captured variables behave like lesson 01's `makeCounter`.**
  There, `count` is genuinely *mutated in place* (`count += 1`), so the one
  existing closure legitimately sees the update. Here, each render/call gets
  a brand new binding instead of mutating the old one — so closures from
  different calls never see each other's values at all. Whether a closure
  can "see updates" depends entirely on whether the captured variable is
  mutated in place or replaced by a fresh binding — not on closures in
  general.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**`this` in Java is always lexical; in JS it's dynamic.** In Java, `this`
inside an instance method always refers to the instance the method was
called on — it's determined by which class the method is defined in, full
stop, and it's the same on every call. There's no way to detach a Java
method from its instance and call it "bare" the way `const detached =
counter.increment` does in JS; a method reference (`counter::increment`)
actually captures the receiver, which is closer to what JS arrow functions
do (see below) than to a plain JS method reference.

**JS `function` expression ≈ Java anonymous class; JS arrow function ≈ Java
lambda.** This is the cleanest mapping, and it's not a coincidence — Java
designed lambdas this way specifically because anonymous classes' `this`
behavior was a known pain point:

```java
class Widget {
  int count = 0;
  Runnable oldWay = new Runnable() {
    public void run() { this.toString(); /* `this` is the Runnable, not Widget */ }
  };
  Runnable newWay = () -> { count++; /* refers to Widget.this.count directly */ };
}
```

An anonymous inner class in Java gets its *own* `this` (you'd need
`Widget.this.count` to reach the outer instance) — same failure mode as a
regular JS `function` callback losing `this`. A Java lambda has no `this` of
its own; it uses the enclosing method's `this` — exactly like a JS arrow
function closing over the surrounding `this`.

**Closures for encapsulation vs Java's `private` fields.** Java gives you
field-level access control (`private`, `protected`) enforced by the
compiler. JS has real `#private` class fields too (lesson 07 touches on
classes), but the closure pattern above predates that and is still common:
encapsulation via "simply not exposing a reference to it," enforced by
scoping rules rather than an access modifier. Functionally similar outcome
(the caller can't reach `items`), different mechanism (no keyword, no
compiler check — just "nothing points to it from outside").

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement each function. Run
`npm run test:watch -- lessons/04-functions-closures-this` and work until all tests are green.
