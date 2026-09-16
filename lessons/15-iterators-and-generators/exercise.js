// Lesson 15 — Iterators & generators
//
// `naturals` is complete — read it, it's the infinite-generator example
// from the README. Implement `take` and `Range` below it.

export function* naturals() {
  let n = 1;
  while (true) {
    yield n++;
  }
}

// 1. A generator that yields up to `count` items from any iterable, then
//    stops — even if the iterable itself is infinite (like naturals()).
//    [...take(naturals(), 3)] -> [1, 2, 3]
//    [...take([10, 20], 5)]   -> [10, 20]   (stops early if the source runs out)
export function* take(iterable, count) {
  throw new Error("not implemented");
}

// 2. A class representing the range [start, end) that implements the
//    iterable protocol BY HAND (a [Symbol.iterator]() method returning an
//    object with .next()) rather than using a generator function.
//    [...new Range(1, 4)] -> [1, 2, 3]
//    for (const n of new Range(0, 2)) { ... } -> visits 0, 1
export class Range {
  constructor(start, end) {
    throw new Error("not implemented");
  }

  [Symbol.iterator]() {
    throw new Error("not implemented");
  }
}
