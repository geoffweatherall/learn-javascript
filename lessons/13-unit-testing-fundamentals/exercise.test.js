import { describe, it, expect, beforeEach } from "vitest";
import { add, createStack } from "./exercise.js";

describe("add", () => {
  // Table-driven: each row runs as its own reported test case.
  it.each([
    [1, 1, 2],
    [2, 3, 5],
    [-1, 1, 0],
    [0, 0, 0],
  ])("add(%i, %i) -> %i", (a, b, expected) => {
    expect(add(a, b)).toBe(expected);
  });
});

describe("createStack", () => {
  let stack;

  // Runs before every `it` below, so each test starts from a fresh,
  // empty stack rather than one left over from a previous test.
  beforeEach(() => {
    stack = createStack();
  });

  it("starts empty", () => {
    expect(stack.size()).toBe(0);
    expect(stack.peek()).toBeUndefined();
  });

  it("grows on push and shrinks on pop", () => {
    stack.push(1);
    stack.push(2);
    expect(stack.size()).toBe(2);
    expect(stack.pop()).toBe(2);
    expect(stack.size()).toBe(1);
  });

  it("peek reads the top item without removing it", () => {
    stack.push(1);
    stack.push(2);
    expect(stack.peek()).toBe(2);
    expect(stack.size()).toBe(2); // unchanged — peek doesn't remove
  });
});
