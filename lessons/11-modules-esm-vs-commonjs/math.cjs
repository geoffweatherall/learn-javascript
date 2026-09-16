// The same function as math.mjs, written the CommonJS way — read this, no
// changes needed. The .cjs extension forces Node to treat this file as
// CommonJS no matter what any package.json says.
function add(a, b) {
  return a + b;
}

module.exports = { add };
