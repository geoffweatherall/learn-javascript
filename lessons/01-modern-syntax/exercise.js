// Lesson 01 — Modern syntax essentials
//
// Fill in each function below so its test in exercise.test.js passes.
// Run `npm run test:watch` and work until all four are green.
//
// Try working from the description and the README before peeking at the
// test file.

// 1. Use a template literal (no string concatenation) to build a greeting.
//    greet("Ada")   -> "Hello, Ada!"
//    greet("Grace") -> "Hello, Grace!"
export function greet(name) {
  throw new Error("not implemented");
}

// 2. Rewrite as an arrow function with an implicit return (no braces).
//    square(4)  -> 16
//    square(-3) -> 9
export const square = (n) => {
  throw new Error("not implemented");
};

// 3. Give `unit` a default value of "px" so callers can omit it.
//    withUnit(10)      -> "10px"
//    withUnit(10, "%") -> "10%"
export function withUnit(value, unit) {
  throw new Error("not implemented");
}

// 4. This should return three functions that each return their own index
//    when called, i.e. counters.map(fn => fn()) -> [0, 1, 2]. Right now
//    they all return the same value — fix the scoping bug by changing
//    exactly one keyword.
export function makeCounters() {
  const counters = [];
  for (var i = 0; i < 3; i++) {
    counters.push(() => i);
  }
  return counters;
}
