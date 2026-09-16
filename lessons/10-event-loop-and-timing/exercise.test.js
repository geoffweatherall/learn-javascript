import { describe, it, expect } from "vitest";
import {
  recordExecutionOrder,
  chainedMicrotasksBeforeTimeout,
} from "./exercise.js";

describe("recordExecutionOrder", () => {
  it("runs sync code, then microtasks, then macrotasks, in that order", async () => {
    const log = await recordExecutionOrder();
    expect(log).toEqual(["sync", "microtask", "macrotask"]);
  });
});

describe("chainedMicrotasksBeforeTimeout", () => {
  it("drains a whole microtask chain before the earlier-scheduled timeout", async () => {
    const log = await chainedMicrotasksBeforeTimeout();
    expect(log).toEqual(["microtask-1", "microtask-2", "timeout"]);
  });
});
