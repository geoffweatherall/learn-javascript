# Lesson 14 — Testing async code & mocks

## Testing promises and async functions

`expect` has dedicated matchers for promises, and `it`'s callback can
itself be `async` so you can `await` directly:

```js
it("resolves with the user's name", async () => {
  const name = await getUserName(1);
  expect(name).toBe("Ada");
});

// Or, without unwrapping the promise yourself:
it("resolves with the user's name", () => {
  return expect(getUserName(1)).resolves.toBe("Ada");
});

it("rejects for an unknown id", () => {
  return expect(getUserName(999)).rejects.toThrow("not found");
});
```

Forgetting to `await`/`return` a promise-based assertion is a classic
mistake: the test function returns before the assertion actually runs, and
a failing assertion can silently report as a pass. Either `await` it, or
`return` the `expect(...)` chain (returning a rejected assertion promise is
what tells the test runner to wait for it and fail if it fails).

### What are `.resolves` and `.rejects`?

They're **properties**, not functions — you write `.resolves` with no
parentheses. Reading one returns a new object that has all the same
matchers (`toBe`, `toEqual`, `toThrow`, …), except they've been rewritten to
wait for the promise to settle and then check the unwrapped value.

So `expect(promise).resolves.toBe("Ada")` has three steps:

- `expect(promise)` returns an object with the matchers.
- `.resolves` is a property that returns a second, promise-aware object with
  the same matchers.
- `.toBe("Ada")` is a method on that second object. It's the one you call,
  and it returns a promise (which is why you must `await` or `return` it).

`.not`, `.rejects` and `.resolves` all work this way: properties that return
a modified matcher object, so they chain without parentheses. Only the final
matcher is a function call.

## Mocking with `vi.fn()`

A mock is a fake function that records how it was called, and lets you
control what it returns, without running the real implementation:

First, the function under test. It takes its dependency (`fetchUser`) as a
parameter, awaits it, and returns the user's name. Because it's an `async`
function, calling it always returns a promise:

```js
async function getUserName(fetchUser, id) {
  const user = await fetchUser(id);
  return user.name;
}
```

Now the test, with a mock standing in for `fetchUser`:

```js
import { vi } from "vitest";

const mockFetch = vi.fn().mockResolvedValue({ name: "Ada" });

await getUserName(mockFetch, 1);

expect(mockFetch).toHaveBeenCalledWith(1);
expect(mockFetch).toHaveBeenCalledTimes(1);
```

This is exactly the "fetcher" pattern from lesson 09 — a function is
handed its dependency as a parameter (rather than importing/calling a real
one directly) specifically *so that* a test can substitute a mock in its
place. This general technique — accepting a dependency as a parameter
instead of reaching out and grabbing it yourself — is called **dependency
injection**, and testability is its main real-world payoff.

## `vi.fn()` variants

```js
vi.fn(() => 42);                    // a fake implementation
vi.fn().mockReturnValue(42);        // always returns 42
vi.fn().mockResolvedValue(42);      // always returns a promise resolving to 42
vi.fn().mockRejectedValue(new Error("fail")); // always returns a rejecting promise
vi.fn()
  .mockReturnValueOnce(1)           // first call
  .mockReturnValueOnce(2);          // second call, then undefined after
```

## `vi.spyOn` — wrap a real function instead of replacing it

Sometimes you want to observe calls to a function that already exists (e.g.
a method on an object) without replacing its behavior entirely:

```js
const logger = { warn: (msg) => console.log(msg) };
const spy = vi.spyOn(logger, "warn");

doSomethingThatWarns(logger);

expect(spy).toHaveBeenCalledWith("something happened");
spy.mockRestore(); // put the original implementation back
```

**Where this shows up in React**: mocking `fetch`, a data-fetching hook, or
an API client module is the standard way to test a component or hook
without making real network calls in a test run. The dependency-injection
pattern above is exactly why well-designed hooks/components often accept a
fetch function or client as a parameter (or via context) rather than
importing one directly — it's what makes them mockable at all.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**`vi.fn()` ≈ Mockito's `mock()`.** `vi.fn().mockReturnValue(42)` is the
same idea as `when(mockThing.getValue()).thenReturn(42)` — a fake standing
in for a real collaborator, configured to return canned values. Vitest's
version is untyped and attaches directly to a plain function rather than a
typed interface/class, since JS has no interfaces for a mocking framework
to implement against — you mock whatever shape of function/object your
code actually calls.

**`toHaveBeenCalledWith`/`toHaveBeenCalledTimes` ≈ Mockito's `verify()`.**
`verify(mockThing).getValue(42)` and `verify(mockThing,
times(1)).getValue()` are the direct equivalents — checking *how* a fake
was used, not just what it returned.

**`vi.spyOn` ≈ Mockito's `spy()`.** Same distinction in both frameworks: a
full mock replaces behavior entirely; a spy wraps a real object/function so
the original still runs (unless you explicitly override a call), while
still recording invocations.

**No interfaces to mock against — dependency injection here means "pass a
function," not "implement an interface."** Java DI (Spring, or manual
constructor injection) typically revolves around interfaces and a
container wiring concrete implementations to them. JS has no interface
construct, so the equivalent pattern is usually just: accept the
dependency as a parameter (or via closure/module) instead of importing it
directly and calling it inline. Same underlying motivation — swappability,
testability — much lighter mechanism.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement each function. Run
`npm run test:watch -- lessons/14-testing-async-and-mocks` — the test file demonstrates `vi.fn()`, `mockResolvedValue`,
`mockRejectedValue`, and `toHaveBeenCalledWith` for real.
