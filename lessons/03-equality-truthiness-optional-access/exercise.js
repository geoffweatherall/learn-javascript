// Lesson 03 — Equality, truthiness & optional access
//
// Fill in each function below so its test in exercise.test.js passes.
// Try working from the description and the README before peeking at the
// test file.

// 1. Return true if a and b are strictly equal, using ===.
//    strictlyEqual(1, 1)   -> true
//    strictlyEqual(1, "1") -> false
export function strictlyEqual(a, b) {
  throw new Error("not implemented");
}

// 2. Return "empty" if the array is empty, otherwise "has items".
//    Use truthiness (an empty array's .length is falsy) rather than
//    comparing .length === 0 directly.
//    describeArray([])      -> "empty"
//    describeArray([1, 2])  -> "has items"
export function describeArray(items) {
  throw new Error("not implemented");
}

// 3. Return the type name JavaScript reports for a value, via typeof.
//    Note the two well-known quirks: typeof [] and typeof null.
//    typeOf(42)   -> "number"
//    typeOf([])   -> "object"
//    typeOf(null) -> "object"
export function typeOf(value) {
  throw new Error("not implemented");
}

// 4. Use optional chaining to safely read a nested city, without throwing
//    if `user`, `user.address`, or the city is missing.
//    cityOf({ address: { city: "Wellington" } }) -> "Wellington"
//    cityOf({ address: {} })                     -> undefined
//    cityOf({})                                  -> undefined
//    cityOf(null)                                -> undefined
export function cityOf(user) {
  throw new Error("not implemented");
}

// 5. Use nullish coalescing (not ||) to default a page size, so that an
//    explicit 0 is respected instead of being overridden.
//    pageSizeOrDefault(10) -> 10
//    pageSizeOrDefault(0)  -> 0   (a real, intentional value — must NOT become 25)
//    pageSizeOrDefault(undefined) -> 25
export function pageSizeOrDefault(pageSize) {
  throw new Error("not implemented");
}
