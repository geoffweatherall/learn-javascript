import { describe, it, expect } from "vitest";
import { createRequire } from "node:module";
import { add } from "./math.mjs";
import { multiply as multiplyEsm } from "./exercise.mjs";

// require() only exists in CommonJS by default — createRequire hands us a
// working one, scoped to this file, so we can load .cjs files from an ESM
// test file. This is exactly the "reaching into CommonJS from ESM" story
// described in the README.
const require = createRequire(import.meta.url);
const { add: addCjs } = require("./math.cjs");
const { multiply: multiplyCjs } = require("./exercise.cjs");

describe("math.mjs vs math.cjs", () => {
  it("both export the same behavior via different module systems", () => {
    expect(add(2, 3)).toBe(5);
    expect(addCjs(2, 3)).toBe(5);
  });
});

describe("exercise.mjs (ESM)", () => {
  it("multiplies via export/import", () => {
    expect(multiplyEsm(3, 4)).toBe(12);
  });
});

describe("exercise.cjs (CommonJS)", () => {
  it("multiplies via module.exports/require", () => {
    expect(multiplyCjs(3, 4)).toBe(12);
  });
});
