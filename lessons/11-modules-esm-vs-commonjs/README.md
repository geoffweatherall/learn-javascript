# Lesson 11 — Modules: ESM vs CommonJS

Two competing module systems exist in the Node/JS world, and you'll meet
both. This repo itself uses one of them (ESM — see `"type": "module"` in
the root [`package.json`](../../package.json), which is why every other
lesson can use plain `import`/`export`).

## CommonJS (the older one, `require`/`module.exports`)

Node's original module system. Loading is synchronous and can happen
anywhere in your code, including conditionally:

```js
// math.cjs
function add(a, b) { return a + b; }
module.exports = { add };

// main.cjs
const { add } = require("./math.cjs");
if (someCondition) {
  const extra = require("./extra.cjs"); // totally fine — require() is just a function call
}
```

## ESM — "ECMAScript Modules" (the modern standard, `import`/`export`)

The module system built into the JS *language itself* (not a Node
invention — this is what browsers run natively too). Imports/exports are
**static** — declared at the top level, resolved before any code runs, and
can't be conditional:

```js
// math.mjs
export function add(a, b) { return a + b; }

// main.mjs
import { add } from "./math.mjs";
```

```js
if (someCondition) {
  import { extra } from "./extra.mjs"; // SyntaxError — not allowed
}
```

For genuinely conditional loading in ESM, there's a separate, deliberately
async form: `const { extra } = await import("./extra.mjs");` — this returns
a promise (lesson 08), unlike CommonJS's `require`, which returns
synchronously.

## How Node decides which system a file uses

Two independent mechanisms, and you'll see both used:

1. **File extension.** `.mjs` is always ESM, `.cjs` is always CommonJS,
   regardless of any other setting.
2. **The nearest `package.json`'s `"type"` field**, for plain `.js` files.
   `"type": "module"` treats `.js` as ESM; `"type": "commonjs"` (or the
   field being absent — that's the default) treats `.js` as CommonJS.

This repo's root `package.json` has `"type": "module"`, which is why every
`.js` file in every lesson so far has been able to use `import`/`export`
directly.

## Interop gotchas

- **CommonJS can't `import` an ESM module directly** — only the reverse.
  From ESM, both `require()` (via `createRequire`, shown in the exercise)
  and `import` work; from CommonJS, there's no synchronous way to load an
  ESM module at all (you'd need a dynamic `import()`, which is async — a
  real limitation, not just a style preference).
- **A CommonJS module's `module.exports = X` becomes the ESM `default`
  export** when imported from ESM — `import pkg from "some-cjs-package"`
  gets the whole `module.exports` object as `pkg`, not necessarily what
  you'd expect from named-import syntax.
- **This is one of the most common real-world Node error messages** —
  `require() of ES Module ... not supported`, or `Cannot use import
  statement outside a module` — both come directly from mismatching a
  file's actual module system against how something tried to load it.

**Where this shows up in React**: every `import` in a React/Vite/Next.js
codebase is ESM syntax. Occasionally you'll hit a config file (some older
Jest/Babel/ESLint configs) still written in CommonJS specifically because
the tool loading it doesn't support ESM configs — recognizing *why* a
`.cjs` file or `require()` call appears in an otherwise-ESM codebase is the
practical skill this lesson is building toward.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**ESM's static imports ≈ Java's module system (JPMS, Java 9+).** Java's
`module-info.java` (`module com.example.app { requires com.example.lib;
exports com.example.api; }`) is a similar idea to ESM: dependencies are
declared explicitly and statically, checked before anything runs. Most Java
code you've written probably predates or ignores JPMS (it's opt-in, and
much of the ecosystem still ships plain, unnamed-module JARs on the
classpath) — if so, the closer everyday analogy is simply Maven/Gradle
dependency declarations plus `import` statements: both are static,
resolved at compile time, non-conditional — same spirit as ESM's `import`.

**CommonJS's `require()` ≈ dynamic classloading.** `require()` is a plain
function call that runs *whenever the surrounding code runs*, can be
wrapped in an `if`, and returns a value like any other function —
conceptually closer to Java reflectively loading a class at runtime
(`Class.forName(...)`) than to a compile-time `import`. That's the core
distinction to hold onto: ESM `import` is a declaration the tooling
resolves ahead of time; CommonJS `require` is a runtime call.

**No classpath — resolution is per-file, via relative paths or package
names.** Java resolves classes against a single classpath/module path
assembled for the whole run. Node resolves each `require`/`import`
specifier independently, either as a relative/absolute file path
(`./math.js`) or by walking up `node_modules` folders looking for a package
name — there's no single global "path" to configure the way `-cp` works in
Java.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

This lesson doesn't use the usual `npm run test:watch` split — since the
whole point is the file-extension mechanism, [`math.mjs`](./math.mjs) and
[`math.cjs`](./math.cjs) are two genuinely different module-system files.
Open [`exercise.mjs`](./exercise.mjs) and [`exercise.cjs`](./exercise.cjs)
and implement the matching function in each (same logic, two different
export styles). [`exercise.test.js`](./exercise.test.js) exercises both
from a single ESM test file — note how it reaches into the CommonJS file
using `createRequire`, and the ESM one using a normal `import`. Run
`npm run test:watch -- lessons/11-modules-esm-vs-commonjs` as usual.
