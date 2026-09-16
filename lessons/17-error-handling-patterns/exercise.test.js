import { describe, it, expect, vi } from "vitest";
import {
  ValidationError,
  validateAge,
  withCleanup,
  describeValidationError,
} from "./exercise.js";

describe("ValidationError", () => {
  it("behaves like a real Error, with an added field and correct name", () => {
    const error = new ValidationError("bad value", "age");
    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(ValidationError);
    expect(error.message).toBe("bad value");
    expect(error.name).toBe("ValidationError");
    expect(error.field).toBe("age");
  });
});

describe("validateAge", () => {
  it("returns the age when valid", () => {
    expect(validateAge(30)).toBe(30);
  });

  it("throws a ValidationError for a negative age", () => {
    expect(() => validateAge(-1)).toThrow(ValidationError);
  });
});

describe("withCleanup", () => {
  it("runs cleanup and returns the result on success", () => {
    const cleanup = vi.fn();
    const result = withCleanup(() => 42, cleanup);
    expect(result).toBe(42);
    expect(cleanup).toHaveBeenCalledTimes(1);
  });

  it("runs cleanup and still propagates the error on failure", () => {
    const cleanup = vi.fn();
    expect(() =>
      withCleanup(() => {
        throw new Error("boom");
      }, cleanup)
    ).toThrow("boom");
    expect(cleanup).toHaveBeenCalledTimes(1);
  });
});

describe("describeValidationError", () => {
  it("formats a caught ValidationError", () => {
    const result = describeValidationError(() => {
      throw new ValidationError("cannot be negative", "age");
    });
    expect(result).toBe("age: cannot be negative");
  });

  it("lets other error types propagate uncaught", () => {
    expect(() =>
      describeValidationError(() => {
        throw new TypeError("wrong type");
      })
    ).toThrow(TypeError);
  });
});
