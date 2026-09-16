import { describe, it, expect } from "vitest";
import { naturals, take, Range } from "./exercise.js";

describe("take", () => {
  it("takes a fixed number of values from an infinite generator", () => {
    expect([...take(naturals(), 3)]).toEqual([1, 2, 3]);
  });

  it("stops early if the source iterable runs out first", () => {
    expect([...take([10, 20], 5)]).toEqual([10, 20]);
  });

  it("works on any iterable, not just generators", () => {
    expect([...take(new Range(1, 100), 3)]).toEqual([1, 2, 3]);
  });
});

describe("Range", () => {
  it("iterates from start up to (not including) end", () => {
    expect([...new Range(1, 4)]).toEqual([1, 2, 3]);
  });

  it("works with for...of", () => {
    const seen = [];
    for (const n of new Range(0, 2)) {
      seen.push(n);
    }
    expect(seen).toEqual([0, 1]);
  });

  it("produces an empty sequence when start >= end", () => {
    expect([...new Range(5, 5)]).toEqual([]);
  });

  it("can be iterated more than once", () => {
    const range = new Range(1, 3);
    expect([...range]).toEqual([1, 2]);
    expect([...range]).toEqual([1, 2]);
  });
});
