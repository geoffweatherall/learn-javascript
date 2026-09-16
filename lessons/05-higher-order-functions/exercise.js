// Lesson 05 — Higher-order functions & array methods
//
// Fill in each function below so its test in exercise.test.js passes.
// Try working from the description and the README before peeking at the
// test file.

// 1. Use .map to double every number.
//    doubleAll([1, 2, 3]) -> [2, 4, 6]
export function doubleAll(numbers) {
  throw new Error("not implemented");
}

// 2. Use .filter to keep only active users.
//    activeOnly([{ name: "Ada", active: true }, { name: "Bo", active: false }])
//      -> [{ name: "Ada", active: true }]
export function activeOnly(users) {
  throw new Error("not implemented");
}

// 3. Use .reduce to sum an array of numbers. Empty array sums to 0.
//    total([1, 2, 3]) -> 6
//    total([])        -> 0
export function total(numbers) {
  throw new Error("not implemented");
}

// 4. Use .reduce to group numbers into { even: [...], odd: [...] }.
//    groupByParity([1, 2, 3, 4]) -> { even: [2, 4], odd: [1, 3] }
export function groupByParity(numbers) {
  throw new Error("not implemented");
}

// 5. Chain .filter, .map, and .reduce (in that order) to sum the doubled
//    values of the even numbers only.
//    sumDoubledEvens([1, 2, 3, 4]) -> 12   (2 and 4 -> doubled: 4 and 8 -> 12)
export function sumDoubledEvens(numbers) {
  throw new Error("not implemented");
}

// 6. Use .find, .some, and .every respectively.
//    firstActive([{ name: "Ada", active: false }, { name: "Bo", active: true }])
//      -> { name: "Bo", active: true }
export function firstActive(users) {
  throw new Error("not implemented");
}

//    anyActive([{ active: false }, { active: true }]) -> true
export function anyActive(users) {
  throw new Error("not implemented");
}

//    allActive([{ active: true }, { active: true }]) -> true
export function allActive(users) {
  throw new Error("not implemented");
}
