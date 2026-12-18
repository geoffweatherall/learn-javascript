# Lesson 03 — Equality, truthiness & optional access

## `===` vs `==`

`===` ("strict equality") compares without converting types. `==` ("loose
equality") first tries to convert the two operands to the same type, then
compares — and the conversion rules are a famous source of surprises:

```js
1 === 1;      // true
1 === "1";    // false — different types, no conversion
1 == "1";     // true  — "1" is converted to 1 first

0 == false;   // true
"" == false;  // true
null == undefined; // true — but null === undefined is false
[] == false;  // true — [] converts to "" converts to 0
```

Rule of thumb: always use `===`/`!==`. There's essentially no situation in
modern code where you want implicit type conversion in a comparison, and
`==`'s rules are not worth memorizing.

**Where this shows up in React**: comparing prop/state values, conditions in
`if`s and ternaries — `===` everywhere, `==` nowhere.

## Truthy and falsy

JavaScript lets you use *any* value where a boolean is expected (an `if`
condition, a `&&`/`||` operand, a ternary) — it just converts the value to
`true` or `false` first. Every value is truthy **except** these eight:

```
false, 0, -0, 0n, "", null, undefined, NaN
```

Everything else — including `"0"`, `"false"`, `[]`, and `{}` — is truthy:

```js
if ("0") console.log("runs — non-empty string is truthy");
if ([]) console.log("runs — even an empty array is truthy");
```

This is what makes `&&`/`||` useful for more than just booleans — they
return one of their *operands*, not always `true`/`false`:

```js
const name = user.name || "Anonymous"; // "Anonymous" if user.name is falsy
user.isAdmin && renderAdminPanel();     // only calls renderAdminPanel if truthy
```

**Where this shows up in React**: `{isLoading && <Spinner />}` is the classic
conditional-rendering pattern — and the classic footgun: `{count && <List />}`
renders a literal `0` on the page when `count` is `0`, because `0` is falsy
but React still renders it (it's not `null`/`undefined`/`false`). The fix is
usually `{count > 0 && <List />}`.

## `typeof`

Returns a string naming a value's type. Useful, but has one famous wart:

```js
typeof 42;         // "number"
typeof "hi";        // "string"
typeof true;        // "boolean"
typeof undefined;   // "undefined"
typeof {};           // "object"
typeof [];           // "object" — arrays are objects; use Array.isArray() instead
typeof null;         // "object" — a 25-year-old bug baked into the language
typeof function(){}; // "function"
```

## Optional chaining `?.`

Safely access a property/call a method that might not exist, without a
manual null check at every step:

```js
const city = user.address?.city; // undefined if user.address is null/undefined
                                  // (instead of throwing)
user.onSave?.();                 // calls onSave only if it exists
items?.[0];                      // optional chaining works on array index too
```

Without it, you'd need `user.address && user.address.city`, repeated at
every level for a deeply nested path — `?.` short-circuits to `undefined`
the moment it hits `null`/`undefined`, and skips the rest of the chain.

## Nullish coalescing `??`

Provide a fallback specifically for `null`/`undefined` — and *only* those
two, unlike `||`, which falls back on *any* falsy value:

```js
const count = 0;
count || 10;  // 10 — wrong! 0 is falsy, so this overrides a legitimate 0
count ?? 10;  // 0  — right — 0 is neither null nor undefined
```

`?.` and `??` are usually used together: read a possibly-missing value, then
supply a default only if it was actually missing.

```js
const city = user.address?.city ?? "Unknown";
```

**Where this shows up in React**: reading optional props/nested API
response fields (`user?.profile?.avatarUrl`), and defaulting a prop where
`0` or `""` is a valid value you don't want clobbered
(`pageSize ?? 25` instead of `pageSize || 25`).

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**`==` isn't Java's `==`.** This is the big one to unlearn: Java's `==` on
objects checks reference identity (like JS's `===` on objects, see below),
and there's no implicit type-converting comparison operator in Java at
all — `1 == "1"` doesn't even compile. JS's `==` is a different, riskier
beast with its own conversion rules; treat it as a legacy feature to avoid,
not as "the `==` you already know."

**`===` on objects is still reference equality.** Even with `===`, two
objects with identical contents are not equal unless they're the *same*
object in memory — same as Java's default `==` on objects, and exactly why
Java gives you `.equals()` to override. JS has no equivalent hook: no
`equals()`, no operator overloading. If you need structural/value equality,
you write the comparison yourself or reach for a library. `Object.is` exists
but is `===` with two edge-case fixes (`NaN`/`-0`), not a value-equality
check.

**Truthy/falsy vs Java's strict `boolean`.** Java requires an actual
`boolean` expression in an `if`/`while` — `if (someString)` doesn't compile
unless `someString` literally *is* a `boolean`. JS's willingness to coerce
anything into `true`/`false` is a deliberate, dynamically-typed design
choice, not a safety gap to route around; it's just a ruleset to learn (the
eight falsy values above), the same way you learned Java's stricter one.

**`?.` vs `Optional`.** Java's closest built-in tool is `Optional<T>` —
`Optional.ofNullable(user).map(User::getAddress).map(Address::getCity)`. It
does the same short-circuiting job as `user.address?.city`, but is a
wrapper *type* you opt into and thread through your code, whereas `?.` is
just an operator you drop into any expression touching a possibly-missing
value, with no wrapping/unwrapping ceremony.

**`??` vs `Optional.orElse` / `Objects.requireNonNullElse`.** Same idea —
supply a fallback specifically for "missing" — but again, no wrapper type
needed; `??` treats `null` and `undefined` as the two flavors of "missing"
in a language that (unlike Java) has both.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement each function. Run
`npm run test:watch -- lessons/03-equality-truthiness-optional-access` and work until all tests are green.
