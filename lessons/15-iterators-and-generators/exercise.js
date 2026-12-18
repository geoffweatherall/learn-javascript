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
  const iterator = iterable[Symbol.iterator]();
  let c = 0;
  while (c < count) {
    const next = iterator.next();
    if (next.done) return;
    yield next.value;
    c++;
  }
}

// 2. A class representing the range [start, end) that implements the
//    iterable protocol BY HAND (a [Symbol.iterator]() method returning an
//    object with .next()) rather than using a generator function.
//    [...new Range(1, 4)] -> [1, 2, 3]
//    for (const n of new Range(0, 2)) { ... } -> visits 0, 1
export class Range {
  #start = 0;
  #end = 0;
  constructor(start, end) {
    this.#start = start;
    this.#end = end;
  }



  [Symbol.iterator]() {
    let count = this.#start;
    return {
      
      next: () => {
        if (count >= this.#end) {
          return {value: undefined, done: true}
        }
        const result = {value: count, done: false}
        count++;
        return result;
      }

  }
}
  }
