// Lesson 02 — Destructuring & spread/rest
//
// Fill in each function below so its test in exercise.test.js passes.
// Try working from the description and the README before peeking at the
// test file.

// 1. Use array destructuring with a rest element to split an array into its
//    first element and "everything else".
//    firstAndRest([1, 2, 3]) -> { first: 1, rest: [2, 3] }
//    firstAndRest([1])       -> { first: 1, rest: [] }
export function firstAndRest(items) {
  const [first, ...rest] = items;
  return {first, rest};
}

// 2. Use object destructuring in the parameter list (no `user.name` access
//    inside the body) to format a user.
//    pluck({ name: "Ada", age: 36 }) -> "Ada (36)"
export function pluck(user) {
  const {name, age} = user;
  return `${name} (${age})`;
}

// 3. Use object spread to merge two settings objects, with `overrides`
//    taking priority over `defaults` for any shared key. Don't mutate
//    either argument.
//    mergeSettings({ theme: "dark", size: "md" }, { size: "lg" })
//      -> { theme: "dark", size: "lg" }
export function mergeSettings(defaults, overrides) {
  return { ...defaults, ...overrides};
}

// 4. Use object rest to return a copy of `user` with the `password` field
//    removed.
//    withoutPassword({ name: "Ada", password: "secret" }) -> { name: "Ada" }
export function withoutPassword(user) {
  const {password, ...rest} = user;
  return rest;
}

// 5. Use array spread (plus a Set, to drop duplicates) to combine two
//    arrays into one array of unique values, in order of first appearance.
//    combineUnique([1, 2], [2, 3]) -> [1, 2, 3]
export function combineUnique(arr1, arr2) {
  return [...new Set([...arr1, ...arr2])];
}

// 6. Use rest parameters to accept any number of numbers and sum them.
//    sum(1, 2, 3) -> 6
//    sum()        -> 0
export function sum(...nums) {
  return nums.reduce((total, n) => total + n, 0);
}
