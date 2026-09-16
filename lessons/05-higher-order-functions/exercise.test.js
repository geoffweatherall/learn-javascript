import { describe, it, expect } from "vitest";
import {
  doubleAll,
  activeOnly,
  total,
  groupByParity,
  sumDoubledEvens,
  firstActive,
  anyActive,
  allActive,
} from "./exercise.js";

describe("doubleAll", () => {
  it("doubles every number", () => {
    expect(doubleAll([1, 2, 3])).toEqual([2, 4, 6]);
  });
});

describe("activeOnly", () => {
  it("keeps only active users", () => {
    const users = [
      { name: "Ada", active: true },
      { name: "Bo", active: false },
    ];
    expect(activeOnly(users)).toEqual([{ name: "Ada", active: true }]);
  });
});

describe("total", () => {
  it("sums the array", () => {
    expect(total([1, 2, 3])).toBe(6);
  });

  it("sums to 0 for an empty array", () => {
    expect(total([])).toBe(0);
  });
});

describe("groupByParity", () => {
  it("splits numbers into even and odd", () => {
    expect(groupByParity([1, 2, 3, 4])).toEqual({ even: [2, 4], odd: [1, 3] });
  });
});

describe("sumDoubledEvens", () => {
  it("filters evens, doubles them, then sums", () => {
    expect(sumDoubledEvens([1, 2, 3, 4])).toBe(12);
  });
});

describe("firstActive", () => {
  it("finds the first active user", () => {
    const users = [
      { name: "Ada", active: false },
      { name: "Bo", active: true },
    ];
    expect(firstActive(users)).toEqual({ name: "Bo", active: true });
  });
});

describe("anyActive", () => {
  it("is true if at least one user is active", () => {
    expect(anyActive([{ active: false }, { active: true }])).toBe(true);
  });

  it("is false if none are active", () => {
    expect(anyActive([{ active: false }])).toBe(false);
  });
});

describe("allActive", () => {
  it("is true only if every user is active", () => {
    expect(allActive([{ active: true }, { active: true }])).toBe(true);
    expect(allActive([{ active: true }, { active: false }])).toBe(false);
  });
});
