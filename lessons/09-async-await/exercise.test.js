import { describe, it, expect } from "vitest";
import {
  getUserNameSafe,
  loadDashboard,
  runSequentially,
} from "./exercise.js";

describe("getUserNameSafe", () => {
  it("returns the user's name on success", async () => {
    const name = await getUserNameSafe(
      () => Promise.resolve({ name: "Ada" }),
      1
    );
    expect(name).toBe("Ada");
  });

  it("returns Unknown when the fetch rejects", async () => {
    const name = await getUserNameSafe(
      () => Promise.reject(new Error("down")),
      1
    );
    expect(name).toBe("Unknown");
  });
});

describe("loadDashboard", () => {
  it("starts both fetches before awaiting either (runs in parallel)", async () => {
    const calls = [];
    let resolveUser;
    let resolvePosts;
    const fetchUser = () =>
      new Promise((resolve) => {
        calls.push("start-user");
        resolveUser = resolve;
      });
    const fetchPosts = () =>
      new Promise((resolve) => {
        calls.push("start-posts");
        resolvePosts = resolve;
      });

    const resultPromise = loadDashboard(fetchUser, fetchPosts, 1);

    // Both fetchers should have already been called synchronously, before
    // either promise resolves — that's what "parallel" means here.
    expect(calls).toEqual(["start-user", "start-posts"]);

    resolveUser({ name: "Ada" });
    resolvePosts([{ id: 1 }]);
    await expect(resultPromise).resolves.toEqual({
      user: { name: "Ada" },
      posts: [{ id: 1 }],
    });
  });
});

describe("runSequentially", () => {
  it("only starts each step after the previous one resolves, in order", async () => {
    const order = [];
    let resolveFirst;
    const steps = [
      () =>
        new Promise((resolve) => {
          order.push("start-1");
          resolveFirst = resolve;
        }),
      () => {
        order.push("start-2");
        return Promise.resolve(20);
      },
      () => {
        order.push("start-3");
        return Promise.resolve(30);
      },
    ];

    const resultPromise = runSequentially(steps);

    // Step 1 has started, but nothing else should have yet — it hasn't
    // resolved. A parallel implementation would have started all three
    // by this point.
    expect(order).toEqual(["start-1"]);

    resolveFirst(10);
    const results = await resultPromise;

    expect(results).toEqual([10, 20, 30]);
    expect(order).toEqual(["start-1", "start-2", "start-3"]);
  });
});
