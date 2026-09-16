// Lesson 12 — Package management basics
//
// These exercises build a tiny bit of semver logic yourself, so the rules
// from the README stop being abstract. Assume every version string is a
// plain "MAJOR.MINOR.PATCH" (no pre-release tags like "-beta.1").

// 1. Parse a version string into its three numeric parts.
//    parseVersion("18.3.1") -> { major: 18, minor: 3, patch: 1 }
export function parseVersion(version) {
  throw new Error("not implemented");
}

// 2. Compare two version strings. Return -1 if a < b, 1 if a > b, 0 if
//    equal — comparing major first, then minor, then patch.
//    compareVersions("1.2.0", "1.10.0") -> -1  (10 > 2 numerically, even
//    though "2" > "1" as a string — this is exactly why you compare
//    numbers, not strings)
export function compareVersions(a, b) {
  throw new Error("not implemented");
}

// 3. Check whether `version` satisfies a range string of the form
//    "^1.2.3", "~1.2.3", or an exact "1.2.3":
//      "^1.2.3" allows any version >= 1.2.3 and < 2.0.0
//      "~1.2.3" allows any version >= 1.2.3 and < 1.3.0
//      "1.2.3"  allows only exactly 1.2.3
//    satisfiesRange("^1.2.3", "1.9.0") -> true
//    satisfiesRange("^1.2.3", "2.0.0") -> false
//    satisfiesRange("~1.2.3", "1.2.9") -> true
//    satisfiesRange("~1.2.3", "1.3.0") -> false
export function satisfiesRange(range, version) {
  throw new Error("not implemented");
}

// 4. Return true if upgrading from `oldVersion` to `newVersion` is a
//    breaking change under semver rules (a different MAJOR number).
//    isBreakingChange("17.0.2", "18.0.0") -> true
//    isBreakingChange("18.2.0", "18.3.1") -> false
export function isBreakingChange(oldVersion, newVersion) {
  throw new Error("not implemented");
}
