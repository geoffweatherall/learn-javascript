import { describe, it, expect } from "vitest";
import {
  firstAndRest,
  pluck,
  mergeSettings,
  withoutPassword,
  combineUnique,
  sum,
} from "./exercise.js";

describe("firstAndRest", () => {
  it("splits an array into its first element and the rest", () => {
    expect(firstAndRest([1, 2, 3])).toEqual({ first: 1, rest: [2, 3] });
  });

  it("returns an empty rest array for a single-element array", () => {
    expect(firstAndRest([1])).toEqual({ first: 1, rest: [] });
  });
});

describe("pluck", () => {
  it("formats a user via destructured parameters", () => {
    expect(pluck({ name: "Ada", age: 36 })).toBe("Ada (36)");
  });
});

describe("mergeSettings", () => {
  it("lets overrides win on shared keys", () => {
    expect(mergeSettings({ theme: "dark", size: "md" }, { size: "lg" })).toEqual({
      theme: "dark",
      size: "lg",
    });
  });

  it("does not mutate either argument", () => {
    const defaults = { theme: "dark", size: "sm" };
    const overrides = { size: "lg" };
    mergeSettings(defaults, overrides);
    expect(defaults).toEqual({ theme: "dark", size: "sm" });
    expect(overrides).toEqual({ size: "lg" });
  });
});

describe("withoutPassword", () => {
  it("removes the password field", () => {
    expect(withoutPassword({ name: "Ada", password: "secret" })).toEqual({
      name: "Ada",
    });
  });
});

describe("combineUnique", () => {
  it("combines two arrays and drops duplicates, keeping first-seen order", () => {
    expect(combineUnique([1, 2], [2, 3])).toEqual([1, 2, 3]);
  });
});

describe("sum", () => {
  it("sums any number of arguments", () => {
    expect(sum(1, 2, 3)).toBe(6);
  });

  it("returns 0 for no arguments", () => {
    expect(sum()).toBe(0);
  });
});
