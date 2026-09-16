import { describe, it, expect } from "vitest";
import {
  createStack,
  createToggle,
  makeCounterObject,
  bindThis,
  createRef,
} from "./exercise.js";

describe("createStack", () => {
  it("pushes, pops, and tracks size via closure, not a public array", () => {
    const stack = createStack();
    expect(stack.size()).toBe(0);
    stack.push(1);
    stack.push(2);
    expect(stack.size()).toBe(2);
    expect(stack.pop()).toBe(2);
    expect(stack.size()).toBe(1);
  });
});

describe("createToggle", () => {
  it("defaults to false and flips on toggle", () => {
    const toggle = createToggle();
    expect(toggle.get()).toBe(false);
    expect(toggle.toggle()).toBe(true);
    expect(toggle.get()).toBe(true);
  });

  it("accepts an initial value", () => {
    const toggle = createToggle(true);
    expect(toggle.get()).toBe(true);
  });
});

describe("makeCounterObject", () => {
  it("increments count even when the returned function is detached", () => {
    const obj = makeCounterObject();
    const increment = obj.getIncrementer();
    increment();
    increment();
    expect(obj.count).toBe(2);
  });
});

describe("bindThis", () => {
  it("permanently binds this so a detached call still works", () => {
    function getValue() {
      return this.value;
    }
    const bound = bindThis(getValue, { value: 42 });
    expect(bound()).toBe(42);
  });
});

describe("createRef", () => {
  it("a getter created before an update still sees the update (mutable box)", () => {
    const ref = createRef(0);
    const getter = ref.makeGetter();
    expect(getter()).toBe(0);
    ref.setValue(5);
    expect(getter()).toBe(5);
  });

  it("multiple getters share the same live value", () => {
    const ref = createRef("a");
    const getterA = ref.makeGetter();
    const getterB = ref.makeGetter();
    ref.setValue("b");
    expect(getterA()).toBe("b");
    expect(getterB()).toBe("b");
  });

  it("independent refs don't share state", () => {
    const refA = createRef(1);
    const refB = createRef(2);
    refA.setValue(100);
    expect(refB.getValue()).toBe(2);
  });
});
