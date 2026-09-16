import { describe, it, expect } from "vitest";
import {
  appendItem,
  removeAt,
  replaceAt,
  updateCity,
  shallowEqual,
} from "./exercise.js";

describe("appendItem", () => {
  it("appends without mutating the original", () => {
    const items = [1, 2];
    expect(appendItem(items, 3)).toEqual([1, 2, 3]);
    expect(items).toEqual([1, 2]);
  });
});

describe("removeAt", () => {
  it("removes the item at the given index without mutating the original", () => {
    const items = ["a", "b", "c"];
    expect(removeAt(items, 1)).toEqual(["a", "c"]);
    expect(items).toEqual(["a", "b", "c"]);
  });
});

describe("replaceAt", () => {
  it("replaces the item at the given index without mutating the original", () => {
    const items = ["a", "b", "c"];
    expect(replaceAt(items, 1, "x")).toEqual(["a", "x", "c"]);
    expect(items).toEqual(["a", "b", "c"]);
  });
});

describe("updateCity", () => {
  it("updates a nested field without mutating the original user or address", () => {
    const user = { name: "Ada", address: { city: "NYC", zip: "10001" } };
    const updated = updateCity(user, "LA");
    expect(updated).toEqual({ name: "Ada", address: { city: "LA", zip: "10001" } });
    expect(user.address.city).toBe("NYC");
  });
});

describe("shallowEqual", () => {
  it("is true for objects with the same top-level entries", () => {
    expect(shallowEqual({ a: 1, b: 2 }, { a: 1, b: 2 })).toBe(true);
  });

  it("is false when key counts differ", () => {
    expect(shallowEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false);
  });

  it("is false when a value differs", () => {
    expect(shallowEqual({ a: 1 }, { a: 2 })).toBe(false);
  });
});
