// Implement using CommonJS syntax — a plain function plus module.exports,
// like math.cjs. No `export`/`import` keywords in this file; they're not
// valid CommonJS.
// multiply(3, 4) -> 12
function multiply(a, b) {
  throw new Error("not implemented");
}

module.exports = { multiply };
