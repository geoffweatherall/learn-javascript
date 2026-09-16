// Lesson 16 — JSON & shaping data
//
// Fill in each function below so its test in exercise.test.js passes.

// 1. Parse a JSON string and return the resulting value.
//    parseJson('{"a":1}') -> { a: 1 }
export function parseJson(json) {
  throw new Error("not implemented");
}

// 2. Serialize a value to a JSON string, pretty-printed with 2-space
//    indentation (the third argument to JSON.stringify).
//    toPrettyJson({ a: 1 }) -> '{\n  "a": 1\n}'
export function toPrettyJson(value) {
  throw new Error("not implemented");
}

// 3. Given the nested API response shape below, return an array of full
//    names ("first last") for active users only.
//    const response = {
//      data: { users: [
//        { first_name: "Ada", last_name: "Lovelace", is_active: true },
//        { first_name: "Grace", last_name: "Hopper", is_active: false },
//      ] },
//    };
//    activeUserFullNames(response) -> ["Ada Lovelace"]
export function activeUserFullNames(response) {
  throw new Error("not implemented");
}

// 4. Given an array of objects each with an `id` field, return a lookup
//    object keyed by id (values are the original objects).
//    indexById([{ id: 1, name: "Ada" }, { id: 2, name: "Grace" }])
//      -> { 1: { id: 1, name: "Ada" }, 2: { id: 2, name: "Grace" } }
export function indexById(items) {
  throw new Error("not implemented");
}
