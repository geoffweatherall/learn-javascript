// Lesson 06 — Objects & arrays in depth
//
// Fill in each function below so its test in exercise.test.js passes.
// None of these should mutate their arguments — write a test-driving
// habit now of always returning a new array/object instead.

// 1. Return a new array with `item` appended, without using .push on the
//    original array.
//    appendItem([1, 2], 3) -> [1, 2, 3]  (and the original [1, 2] is untouched)
export function appendItem(items, item) {
  throw new Error("not implemented");
}

// 2. Return a new array with the element at `index` removed, without using
//    .splice on the original array.
//    removeAt(["a", "b", "c"], 1) -> ["a", "c"]
export function removeAt(items, index) {
  throw new Error("not implemented");
}

// 3. Return a new array with the element at `index` replaced by `value`,
//    without mutating the original.
//    replaceAt(["a", "b", "c"], 1, "x") -> ["a", "x", "c"]
export function replaceAt(items, index, value) {
  throw new Error("not implemented");
}

// 4. `user` looks like { name, address: { city, zip } }. Return a new user
//    object with `city` updated, without mutating `user` OR `user.address`
//    (both need their own spread — this is the shallow-copy trap).
//    updateCity({ name: "Ada", address: { city: "NYC", zip: "10001" } }, "LA")
//      -> { name: "Ada", address: { city: "LA", zip: "10001" } }
export function updateCity(user, city) {
  throw new Error("not implemented");
}

// 5. Return true if two plain objects have exactly the same top-level
//    key/value pairs (a shallow equality check) — not the same reference.
//    shallowEqual({ a: 1, b: 2 }, { a: 1, b: 2 }) -> true
//    shallowEqual({ a: 1 }, { a: 1, b: 2 })       -> false
export function shallowEqual(objA, objB) {
  throw new Error("not implemented");
}
