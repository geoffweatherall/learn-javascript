import { describe, it, expect } from "vitest";
import { greet, square, withUnit, makeCounters } from "./exercise.js";

describe("greet", () => {
  it("builds a greeting with a template literal", () => {
    expect(greet("Ada")).toBe("Hello, Ada!");
    expect(greet("Grace")).toBe("Hello, Grace!");
  });
});

describe("square", () => {
  it("returns the square of a number", () => {
    expect(square(4)).toBe(16);
    expect(square(-3)).toBe(9);
  });
});

describe("withUnit", () => {
  it("defaults the unit to px", () => {
    expect(withUnit(10)).toBe("10px");
  });

  it("uses the given unit when one is provided", () => {
    expect(withUnit(10, "%")).toBe("10%");
  });
});

describe("makeCounters", () => {
  it("gives each counter its own captured index", () => {
    const counters = makeCounters();
    expect(counters.map((fn) => fn())).toEqual([0, 1, 2]);
  });
});
