// Lesson 13 — Unit testing fundamentals
//
// The test file for this lesson is already complete — read it first to see
// beforeEach and it.each used for real, then implement these two exports
// so all its tests pass.

// 1. Add two numbers.
export function add(a, b) {
  return a+b;
}

// 2. Return an object { push, pop, size, peek } backed by a private array
//    (same shape as lesson 04's createStack — peek is new: it returns the
//    top item WITHOUT removing it, or undefined if the stack is empty).
export function createStack() {

  const stack = [];
  return {
    peek: () => stack[stack.length-1],
    pop: () => stack.pop(),
    size: () => stack.length,
    push: (item) => stack.push(item)
  };
}
