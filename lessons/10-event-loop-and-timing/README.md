# Lesson 10 — The event loop & timing

JavaScript runs on a **single thread**. There's no equivalent of spinning up
a new Java `Thread` for concurrent work — everything you write runs one
statement at a time, on that one thread. So how does `setTimeout`, a
network request, and your regular code all seem to happen "at once"? The
event loop.

## The model, roughly

- **Call stack**: your currently-running synchronous code. Nothing else runs
  while this is non-empty.
- **Task/callback queues**: where callbacks wait once their async trigger
  (a timer firing, a promise settling, an I/O event completing) is ready.
- **Event loop**: a simple, endless loop that says "is the call stack
  empty? If so, take the next callback from the queue and run it."

Nothing from a queue runs until the call stack is completely empty. This is
why a `setTimeout(fn, 0)` doesn't run immediately — it still has to wait for
whatever synchronous code is currently running (and everything already
queued ahead of it) to finish first.

## Microtasks vs macrotasks — two separate queues

Promise callbacks (`.then`, `async`/`await` continuations, `queueMicrotask`)
go into the **microtask queue**. `setTimeout`/`setInterval` callbacks go
into the **macrotask (a.k.a. "task") queue**. The rule that trips people up:
**the entire microtask queue is drained before the next macrotask runs** —
every microtask queued, including ones queued *while* draining, runs before
`setTimeout` gets a turn, even a `setTimeout(fn, 0)` queued earlier:

```js
console.log("1");

setTimeout(() => console.log("2 (macrotask)"), 0);

Promise.resolve().then(() => console.log("3 (microtask)"));

console.log("4");

// Output: 1, 4, 3 (microtask), 2 (macrotask)
```

Walking through it: `console.log("1")` and `"4"` run immediately —
synchronous code always runs first, before the loop even looks at a queue.
`setTimeout` and `.then` both *schedule* callbacks rather than running them
inline, so they wait. Once the synchronous code finishes and the stack is
empty, the loop checks microtasks first — the `.then` callback runs,
logging `"3"`. Only once the microtask queue is fully empty does the loop
move on to a macrotask — the `setTimeout` callback finally runs, logging
`"2"`. `setTimeout(fn, 0)` means "run as soon as possible," not "run
immediately" or even "run next" — it still queues behind every microtask.

## Why this matters practically

Async code doesn't run "whenever" — it's deterministic, just on two
separate queues with a strict priority order between them. If you see
promise-based logic apparently running "before" a timer that was scheduled
earlier, this is why: microtasks always drain first.

**Where this shows up in React**: React's state updates and effects are
scheduled onto these same queues, so this ordering explains real behavior
you'll see, e.g. why several `setState` calls made synchronously in one
event handler get batched into a single re-render (React processes them
before yielding back to the event loop), while a `setState` inside a
`setTimeout` callback runs as its own, separate turn.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**No threads at all, by default — this is the real mental shift.** Java's
default answer to "do two things at once" is genuine parallelism: spin up a
`Thread`, or submit to an `ExecutorService`, and now two call stacks
genuinely run at the same time (a real difference from JS, not just a
naming one), which is also why Java needs `synchronized`, locks, and
`volatile` — real concurrent mutation of shared state is possible. In
plain JS there's exactly one call stack, ever (Web Workers/`worker_threads`
exist for true parallelism, but they don't share memory the way Java
threads do — they message-pass). A huge category of Java concurrency bugs —
races on shared mutable state between threads — simply can't happen in
ordinary JS code, because nothing ever actually interrupts your code
mid-statement to run something else.

**The closest Java mental model: a single-threaded reactor / event loop
server.** If you've used Netty, Vert.x, or Node itself from the Java side,
this *is* that same pattern: one thread continuously pulls the next ready
callback off a queue and runs it to completion before picking up the next
one. The event loop described above is that pattern, applied to the entire
JS runtime, not just a network server.

**Microtask vs macrotask has no Java parallel — because Java doesn't need
one.** This distinction exists specifically to answer "given only one
thread, which pending callback runs next?" Java's thread pools have
scheduling questions too (which thread picks up which task), but nothing
shaped like "two queues, drain one entirely before touching the other" —
that's purely a consequence of everything sharing one stack.

**Blocking the thread is a much bigger deal in JS.** In Java, one thread
blocking (e.g. `Thread.sleep`, a slow synchronous call) only stalls that
thread — others keep running. In JS, there is no "other thread": a long
synchronous loop or expensive computation freezes *everything* — timers,
promise callbacks, UI rendering, all of it — until that code finishes. This
is exactly why long-running work gets broken into async chunks or moved to
a Worker, rather than just "run it in the background" the way you might
reach for a new thread in Java.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

This lesson is about a mental model more than new syntax, so the exercise
is a predict-then-verify one: implement `recordOrder`, which the tests use
to capture the actual run order of a mix of synchronous code, promises, and
timeouts — then compare it against what you'd predict from the rules above.

Run `npm run test:watch -- lessons/10-event-loop-and-timing` and work until all tests are green.
