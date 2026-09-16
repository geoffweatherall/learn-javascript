import { describe, it, expect } from "vitest";
import {
  parseJson,
  toPrettyJson,
  activeUserFullNames,
  indexById,
} from "./exercise.js";

describe("parseJson", () => {
  it("parses a JSON string into a plain object", () => {
    expect(parseJson('{"a":1}')).toEqual({ a: 1 });
  });
});

describe("toPrettyJson", () => {
  it("stringifies with 2-space indentation", () => {
    expect(toPrettyJson({ a: 1 })).toBe('{\n  "a": 1\n}');
  });
});

describe("activeUserFullNames", () => {
  it("returns full names of active users only", () => {
    const response = {
      data: {
        users: [
          { first_name: "Ada", last_name: "Lovelace", is_active: true },
          { first_name: "Grace", last_name: "Hopper", is_active: false },
        ],
      },
    };
    expect(activeUserFullNames(response)).toEqual(["Ada Lovelace"]);
  });
});

describe("indexById", () => {
  it("builds a lookup object keyed by id", () => {
    const users = [
      { id: 1, name: "Ada" },
      { id: 2, name: "Grace" },
    ];
    expect(indexById(users)).toEqual({
      1: { id: 1, name: "Ada" },
      2: { id: 2, name: "Grace" },
    });
  });
});
