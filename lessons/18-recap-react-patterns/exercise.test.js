import { describe, it, expect, vi } from "vitest";
import { createStore } from "./exercise.js";

describe("createStore", () => {
  it("returns the initial state", () => {
    const store = createStore({ count: 0 });
    expect(store.getState()).toEqual({ count: 0 });
  });

  it("merges partial updates immutably", () => {
    const store = createStore({ count: 0, name: "Ada" });
    const before = store.getState();

    store.setState({ count: 1 });

    expect(store.getState()).toEqual({ count: 1, name: "Ada" });
    expect(before).toEqual({ count: 0, name: "Ada" }); // old snapshot untouched
  });

  it("notifies subscribers with the new state on every update", () => {
    const store = createStore({ count: 0 });
    const listener = vi.fn();
    store.subscribe(listener);

    store.setState({ count: 1 });

    expect(listener).toHaveBeenCalledWith({ count: 1 });
  });

  it("supports multiple independent subscribers", () => {
    const store = createStore({ count: 0 });
    const a = vi.fn();
    const b = vi.fn();
    store.subscribe(a);
    store.subscribe(b);

    store.setState({ count: 5 });

    expect(a).toHaveBeenCalledWith({ count: 5 });
    expect(b).toHaveBeenCalledWith({ count: 5 });
  });

  it("unsubscribe stops further notifications to that listener only", () => {
    const store = createStore({ count: 0 });
    const a = vi.fn();
    const b = vi.fn();
    const unsubscribeA = store.subscribe(a);
    store.subscribe(b);

    unsubscribeA();
    store.setState({ count: 1 });

    expect(a).not.toHaveBeenCalled();
    expect(b).toHaveBeenCalledWith({ count: 1 });
  });
});
