import { describe, it, expect } from "vitest";
import {
  parseVersion,
  compareVersions,
  satisfiesRange,
  isBreakingChange,
} from "./exercise.js";

describe("parseVersion", () => {
  it("splits a version string into numeric parts", () => {
    expect(parseVersion("18.3.1")).toEqual({ major: 18, minor: 3, patch: 1 });
  });
});

describe("compareVersions", () => {
  it("compares numerically, not lexicographically", () => {
    expect(compareVersions("1.2.0", "1.10.0")).toBe(-1);
    expect(compareVersions("1.10.0", "1.2.0")).toBe(1);
  });

  it("returns 0 for equal versions", () => {
    expect(compareVersions("1.2.3", "1.2.3")).toBe(0);
  });

  it("falls back to minor, then patch", () => {
    expect(compareVersions("1.2.3", "1.2.4")).toBe(-1);
    expect(compareVersions("1.3.0", "1.2.9")).toBe(1);
  });
});

describe("satisfiesRange", () => {
  it("caret allows minor and patch updates but not major", () => {
    expect(satisfiesRange("^1.2.3", "1.2.3")).toBe(true);
    expect(satisfiesRange("^1.2.3", "1.9.0")).toBe(true);
    expect(satisfiesRange("^1.2.3", "2.0.0")).toBe(false);
    expect(satisfiesRange("^1.2.3", "1.2.2")).toBe(false);
  });

  it("tilde allows only patch updates", () => {
    expect(satisfiesRange("~1.2.3", "1.2.9")).toBe(true);
    expect(satisfiesRange("~1.2.3", "1.3.0")).toBe(false);
  });

  it("an exact version allows only that version", () => {
    expect(satisfiesRange("1.2.3", "1.2.3")).toBe(true);
    expect(satisfiesRange("1.2.3", "1.2.4")).toBe(false);
  });
});

describe("isBreakingChange", () => {
  it("is true when the major version changes", () => {
    expect(isBreakingChange("17.0.2", "18.0.0")).toBe(true);
  });

  it("is false for minor/patch-only changes", () => {
    expect(isBreakingChange("18.2.0", "18.3.1")).toBe(false);
  });
});
