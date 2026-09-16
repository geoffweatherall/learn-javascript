import { describe, it, expect } from "vitest";
import {
  strictlyEqual,
  describeArray,
  typeOf,
  cityOf,
  pageSizeOrDefault,
} from "./exercise.js";

describe("strictlyEqual", () => {
  it("is true for same type, same value", () => {
    expect(strictlyEqual(1, 1)).toBe(true);
  });

  it("is false across different types", () => {
    expect(strictlyEqual(1, "1")).toBe(false);
  });
});

describe("describeArray", () => {
  it("reports an empty array as empty", () => {
    expect(describeArray([])).toBe("empty");
  });

  it("reports a non-empty array as has items", () => {
    expect(describeArray([1, 2])).toBe("has items");
  });
});

describe("typeOf", () => {
  it("reports number", () => {
    expect(typeOf(42)).toBe("number");
  });

  it("reports object for arrays", () => {
    expect(typeOf([])).toBe("object");
  });

  it("reports object for null", () => {
    expect(typeOf(null)).toBe("object");
  });
});

describe("cityOf", () => {
  it("reads a nested city when present", () => {
    expect(cityOf({ address: { city: "Wellington" } })).toBe("Wellington");
  });

  it("returns undefined when the city is missing", () => {
    expect(cityOf({ address: {} })).toBeUndefined();
  });

  it("returns undefined when the address is missing", () => {
    expect(cityOf({})).toBeUndefined();
  });

  it("returns undefined when user itself is null", () => {
    expect(cityOf(null)).toBeUndefined();
  });
});

describe("pageSizeOrDefault", () => {
  it("returns the given page size", () => {
    expect(pageSizeOrDefault(10)).toBe(10);
  });

  it("respects an explicit 0 instead of defaulting", () => {
    expect(pageSizeOrDefault(0)).toBe(0);
  });

  it("defaults when the page size is undefined", () => {
    expect(pageSizeOrDefault(undefined)).toBe(25);
  });
});
