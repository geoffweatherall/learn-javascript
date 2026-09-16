import { describe, it, expect } from "vitest";
import {
  delay,
  withFallback,
  allResults,
  summarize,
  firstToSettle,
} from "./exercise.js";

describe("delay", () => {
  it("resolves with the given value after roughly the given delay", async () => {
    const result = await delay(10, "done");
    expect(result).toBe("done");
  });
});

describe("withFallback", () => {
  it("resolves with the original value on success", async () => {
    await expect(withFallback(Promise.resolve(1), 0)).resolves.toBe(1);
  });

  it("resolves with the fallback on rejection", async () => {
    await expect(
      withFallback(Promise.reject(new Error("boom")), 0)
    ).resolves.toBe(0);
  });
});

describe("allResults", () => {
  it("resolves with every value in order", async () => {
    await expect(
      allResults([Promise.resolve(1), Promise.resolve(2), Promise.resolve(3)])
    ).resolves.toEqual([1, 2, 3]);
  });
});

describe("summarize", () => {
  it("splits fulfilled values from rejection reasons", async () => {
    const result = await summarize([
      Promise.resolve(1),
      Promise.reject(new Error("bad")),
      Promise.resolve(2),
    ]);
    expect(result).toEqual({ fulfilled: [1, 2], rejected: ["bad"] });
  });
});

describe("firstToSettle", () => {
  it("settles with whichever promise resolves first", async () => {
    const result = await firstToSettle([delay(50, "slow"), delay(5, "fast")]);
    expect(result).toBe("fast");
  });
});
