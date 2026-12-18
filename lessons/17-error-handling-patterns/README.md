# Lesson 17 — Error handling patterns

## Custom `Error` subclasses

Extending the built-in `Error` gives you a distinguishable error type,
carrying whatever extra data is useful, while still behaving like a normal
error (`.message`, `.stack`, works with `try`/`catch`, `instanceof`):

```js
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError"; // shows up in stack traces/logs
    this.field = field;
  }
}

function validateAge(age) {
  if (age < 0) {
    throw new ValidationError("age cannot be negative", "age");
  }
}

try {
  validateAge(-1);
} catch (error) {
  if (error instanceof ValidationError) {
    console.log(`${error.field}: ${error.message}`);
  } else {
    throw error; // not the error type we know how to handle — let it propagate
  }
}
```

`error.name = "ValidationError"` matters specifically because `super(message)`
doesn't set it — without this line, `error.name` would just say `"Error"`,
and `error.toString()`/stack traces would be less useful.

## `try`/`catch`/`finally` boundaries

`finally` runs whether the `try` block succeeded, threw, or even `return`ed
early — useful for cleanup that must always happen:

```js
function withLock(lock, fn) {
  lock.acquire();
  try {
    return fn();
  } finally {
    lock.release(); // runs on success, on a thrown error, and on early return
  }
}
```

Catch only the error types you actually know how to handle, and re-throw
anything else — swallowing an error you don't understand (an empty
`catch {}`) hides real bugs instead of fixing them.

## No checked exceptions

Every JS error is, in Java terms, "unchecked" — nothing in the language
forces you to declare or handle a possible throw. A function's signature
never tells you it can throw; you find out by reading its implementation
or its documentation:

```js
function parseConfig(json) {
  return JSON.parse(json); // can throw a SyntaxError — nothing about this
}                           // function's signature warns you
```

This makes `try`/`catch` boundaries a deliberate design decision on your
part — placed where *you* decide errors should be handled or reported —
rather than something the compiler nudges you toward.

**Where this shows up in React**: an **Error Boundary** is a class
component that catches JS errors thrown anywhere in its child component
tree during rendering, and shows fallback UI instead of crashing the whole
app — conceptually a `try`/`catch` wrapped around a whole subtree of UI,
existing specifically because a normal `try`/`catch` inside a function
component can't catch an error thrown by a *different* component during
render. Custom error classes are exactly what a global error handler or
error-reporting integration (e.g. Sentry) uses to categorize what actually
went wrong.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**Every JS exception is like Java's unchecked (`RuntimeException`)
exceptions — there's no checked-exception concept at all.** This is the
headline difference to internalize: Java forces you to either catch or
declare (`throws`) a checked exception, enforced by the compiler. JS has
one category of throwable, full stop, and nothing enforces handling it —
a rejected promise or a thrown error can go completely unhandled and
you'll only find out at runtime (an "unhandled rejection" warning, or a
crash). This makes reading a function's actual implementation (or its
docs) the only way to know it can throw — there's no `throws IOException`
signature to warn you.

**Extending `Error` ≈ extending `RuntimeException`.** Structurally
identical move: `class ValidationError extends Error` is `class
ValidationException extends RuntimeException`. The difference is entirely
about what happens if you *don't* catch it — Java's unchecked exceptions
already behave like this (propagate silently until caught or the thread
dies), so this part isn't new if you're used to using unchecked exceptions
already; it's just that JS has no checked category to contrast it with.

**`error.name` vs Java's class hierarchy for `instanceof`.** Java code
distinguishes exception types purely through the class hierarchy —
`catch (ValidationException e)` filters by actual type, checked at compile
time. JS's `instanceof ValidationError` does the same thing at runtime, but
`error.name` is a separate, convention-only string property, used mainly
for logging/display — nothing enforces that it matches the actual class
name (that's why `super(message)` doesn't set it for you, and why the
example above sets it manually).

**`finally` ≈ Java's `finally` — identical semantics.** No difference
here: runs on success, on a thrown exception, and on an early `return`, in
both languages. Java's try-with-resources (`AutoCloseable`) has no direct
JS equivalent — you write the `finally`-based cleanup by hand.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement each function. Run
`npm run test:watch -- lessons/17-error-handling-patterns` and work until all tests are green.
