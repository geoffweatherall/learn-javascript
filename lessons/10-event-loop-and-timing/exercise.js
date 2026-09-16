// Lesson 10 — The event loop & timing
//
// Both exercises ask you to schedule work using specific APIs, deliberately
// writing the scheduling calls in a particular source order, so you can see
// that WHICH QUEUE something lands on determines execution order — not the
// order it appears in your code.

// 1. Build a log array. Record, in this order of *execution* (not
//    necessarily the order you write the scheduling calls):
//      "sync"      — pushed directly, synchronously
//      "microtask" — pushed inside a Promise .then() callback
//      "macrotask" — pushed inside a setTimeout(..., 0) callback
//    Return a promise that resolves with the completed log array once all
//    three entries have been recorded (i.e. resolve it from inside the
//    macrotask callback, since that one finishes last).
export function recordExecutionOrder() {
  throw new Error("not implemented");
}

// 2. Same idea, but prove that the ENTIRE microtask queue drains before the
//    next macrotask — even microtasks queued after the macrotask, and even
//    a chain of them. In your source code, schedule the setTimeout FIRST,
//    then schedule a promise chain of two .then() calls (the second
//    .then() runs because the first one returns something / resolves).
//    Despite the timeout being scheduled first, the log should end up as
//    ["microtask-1", "microtask-2", "timeout"].
export function chainedMicrotasksBeforeTimeout() {
  throw new Error("not implemented");
}
