import { describe, it, expect, vi } from "vitest";
import { getUserName, saveAndNotify } from "./exercise.js";

describe("getUserName", () => {
  it("calls fetchUser with the given id and returns the name", async () => {
    const fetchUser = vi.fn().mockResolvedValue({ name: "Ada" });

    const name = await getUserName(fetchUser, 1);

    expect(name).toBe("Ada");
    expect(fetchUser).toHaveBeenCalledWith(1);
    expect(fetchUser).toHaveBeenCalledTimes(1);
  });
});

describe("saveAndNotify", () => {
  it("notifies success and returns the result when save succeeds", async () => {
    const save = vi.fn().mockResolvedValue({ id: 1 });
    const notify = vi.fn();

    const result = await saveAndNotify(save, notify, { name: "Ada" });

    expect(result).toEqual({ id: 1 });
    expect(save).toHaveBeenCalledWith({ name: "Ada" });
    expect(notify).toHaveBeenCalledWith("success");
  });

  it("notifies failure and rethrows when save rejects", async () => {
    const error = new Error("network down");
    const save = vi.fn().mockRejectedValue(error);
    const notify = vi.fn();

    await expect(saveAndNotify(save, notify, { name: "Ada" })).rejects.toThrow(
      "network down"
    );
    expect(notify).toHaveBeenCalledWith("failure");
  });
});
