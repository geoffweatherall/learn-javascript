// Lesson 17 — Error handling patterns
//
// Fill in each piece below so the tests in exercise.test.js pass.

// 1. A custom error class. The constructor takes (message, field), calls
//    super(message), sets this.name to "ValidationError" (super() does NOT
//    do this for you), and stores `field` on the instance.
export class ValidationError extends Error {
  constructor(message, field) {
    throw new Error("not implemented");
  }
}

// 2. Throw a ValidationError("age cannot be negative", "age") if age < 0.
//    Otherwise return age unchanged.
export function validateAge(age) {
  throw new Error("not implemented");
}

// 3. Call fn(). Whether it returns normally or throws, call cleanup()
//    afterwards (use try/finally — don't just call cleanup twice in two
//    branches). Return fn()'s result on success; let a thrown error
//    propagate to the caller as normal (don't swallow it).
export function withCleanup(fn, cleanup) {
  throw new Error("not implemented");
}

// 4. Call fn(). If it throws a ValidationError, catch it and return
//    `${field}: ${message}` (using the error's own .field and .message).
//    If it throws anything else, don't handle it — let it propagate.
export function describeValidationError(fn) {
  throw new Error("not implemented");
}
