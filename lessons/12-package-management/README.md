# Lesson 12 — Package management basics

This lesson is more reading than coding — it's about the file you've
already been running `npm test` against.

## `package.json`

The manifest for a JS project — name, scripts, and (most importantly)
dependencies:

```json
{
  "name": "learn-javascript",
  "type": "module",
  "scripts": {
    "test": "vitest run"
  },
  "dependencies": {
    "react": "^18.3.1"
  },
  "devDependencies": {
    "vitest": "^5.0.1"
  }
}
```

- **`dependencies`**: needed to *run* the app (e.g. `react` itself).
- **`devDependencies`**: only needed while *developing* (test runners,
  bundlers, linters) — not shipped/installed in a production build.
- **`scripts`**: named shell commands, run via `npm run <name>` (a couple,
  like `test` and `start`, can drop the `run`). This repo's `npm test` and
  `npm run test:watch` are exactly this — check the root
  [`package.json`](../../package.json).

## Semantic versioning (semver)

Version numbers follow `MAJOR.MINOR.PATCH`, and the numbers are a promise
about what kind of change happened:

- **MAJOR** — breaking changes (code using this dependency may need updates)
- **MINOR** — new features, backwards-compatible
- **PATCH** — bug fixes, backwards-compatible

The prefix in front of a version in `package.json` controls how much of
that your installs are allowed to drift automatically:

```json
"react": "^18.3.1"   // ^ = accept MINOR and PATCH updates: >=18.3.1 <19.0.0
"react": "~18.3.1"   //  ~ = accept PATCH updates only:     >=18.3.1 <18.4.0
"react": "18.3.1"    // exact version only, no updates
```

`^` is npm's default when you `npm install <package>`, and by far the most
common choice in practice.

## The lockfile

`package.json` says "any 18.x is fine." That's not enough to reproduce an
exact install later — two people running `npm install` a week apart could
get different actual versions, and worse, so could every *transitive*
dependency (your dependencies' own dependencies), which `package.json`
doesn't even mention directly. `package-lock.json` records the exact
resolved version of *everything* in the dependency tree, so `npm ci`
(typically used in CI/deploy pipelines) installs byte-for-byte the same
tree every time, regardless of what's technically allowed to have changed
in the meantime. Always commit the lockfile.

## Installing and running things

```bash
npm install                # install everything from package.json
npm install lodash         # add a new runtime dependency
npm install -D vitest      # add a new dev dependency
npm run test:watch         # run a named script
npx some-cli-tool          # run a package's CLI without installing it globally
```

**Where this shows up in React**: every React project starts with a
`package.json` listing `react`/`react-dom` as dependencies and whatever
bundler/dev-server (Vite, webpack, Next.js) as a dev dependency (or as the
whole framework, for Next.js). Version mismatches between `react` and
`react-dom` — they're meant to always match exactly — are a real, common
source of confusing bugs, which is exactly why understanding semver ranges
matters in practice, not just in theory.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**`package.json` ≈ `pom.xml` (Maven) or `build.gradle` (Gradle).** Same
role: name, version, dependencies, build/run commands. `scripts` in
`package.json` are closer to Gradle tasks than to Maven's more rigid
lifecycle phases — arbitrary named shell commands, not a fixed set of
build stages.

**`dependencies` vs `devDependencies` ≈ Maven's default scope vs `test`/
`provided` scopes.** Not an exact match, but the intent is the same:
distinguish "needed at runtime" from "only needed to build/test."

**semver is a convention in JS, a convention in Java too — but npm
enforces the *notation* more strictly.** Maven/Gradle version ranges exist
(`[1.0,2.0)`) but are used far less often in practice — most Java projects
pin exact versions and bump by hand, whereas an npm project auto-accepts a
whole range by default (`^`) unless you deliberately pin. Neither ecosystem
can force a library author to *actually* follow semver correctly — it's a
convention, not something the tooling verifies — but you'll feel the
difference: silently picking up a new compatible-in-theory minor version on
every fresh `npm install` is normal in the JS world in a way it typically
isn't in a Maven build.

**The lockfile has no single Maven equivalent, and that's a real
difference, not just naming.** Maven's default dependency resolution
(nearest-wins, resolved fresh from the POMs at build time) doesn't produce
or require a lockfile-like artifact by default — reproducibility relies on
pinned versions and a shared, typically-stable set of repository artifacts.
Gradle *has* an opt-in lockfile feature, but it's not the default the way
`package-lock.json` is for npm. `package-lock.json` pins the *entire
resolved tree*, transitive dependencies included, and is committed and
regenerated automatically — closer in spirit to Gradle's opt-in lockfiles
than to typical Maven practice.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) — this lesson's exercises are about
reading and reasoning over version ranges and a small dependency graph,
rather than new syntax. Run `npm run test:watch -- lessons/12-package-management` and work until all tests
are green.
