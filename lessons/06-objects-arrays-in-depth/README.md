# Lesson 06 — Objects & arrays in depth

## Reference vs value semantics

Primitives (`number`, `string`, `boolean`, `null`, `undefined`, `bigint`,
`symbol`) are compared and copied **by value**. Objects and arrays are
compared and copied **by reference**:

```js
let a = 5;
let b = a;
b = 10;
// a is still 5 — b got a copy of the value

const obj1 = { count: 5 };
const obj2 = obj1;
obj2.count = 10;
obj1.count; // 10 — obj1 and obj2 point at the *same* object
```

This is also why `===` on two separately-created objects with identical
contents is `false` — see lesson 03:

```js
{ count: 5 } === { count: 5 }; // false — two different objects in memory
const same = { count: 5 };
same === same; // true — literally the same reference
```

**Where this shows up in React**: this is *the* reason React's rule "never
mutate state directly" exists. React decides whether to re-render by
checking if the new state is a `===`-different reference from the old one.
Mutating `state.items.push(x)` keeps the same reference — React sees no
change and skips the re-render, even though the array's contents changed.

## Mutating vs non-mutating array methods

Some array methods change the array in place; others return a new one.
Mixing these up is one of the most common React state bugs:

```js
// Mutating — avoid on state:
arr.push(x); arr.pop(); arr.shift(); arr.unshift(x);
arr.splice(1, 1); arr.sort(); arr.reverse();

// Non-mutating — return a new array, leave the original alone:
arr.concat(x); arr.slice(1); [...arr, x];
arr.filter(...); arr.map(...);
arr.toSorted(); arr.toReversed(); // ES2023 non-mutating counterparts
```

```js
// Instead of: items.push(newItem)
const updated = [...items, newItem];

// Instead of: items.splice(index, 1)
const updated = items.filter((_, i) => i !== index);

// Instead of: items[index] = newValue
const updated = items.map((item, i) => (i === index ? newValue : item));
```

## Shallow vs deep copy

Spread (lesson 02) and `Object.assign`/`Array.from`/`.slice()` all copy only
**one level deep**. Nested objects/arrays are still shared references:

```js
const original = { user: { name: "Ada" } };
const shallowCopy = { ...original };
shallowCopy.user.name = "Grace";
original.user.name; // "Grace" — the nested `user` object was never copied,
                     // just the reference to it
```

To actually copy nested structures, either spread at every level that
changed, or use a helper:

```js
const updated = { ...original, user: { ...original.user, name: "Grace" } };

// or, for a full deep clone of plain JSON-safe data:
const clone = structuredClone(original);
```

**Where this shows up in React**: updating a nested piece of state
correctly is the single most common place people get tripped up —
`setState({ ...state, user: { ...state.user, name } })`, spreading at every
level you're changing, is the standard pattern. It's also why many teams
reach for a library (Immer, used inside Redux Toolkit) that lets you write
what *looks* like a mutation but produces a correctly-copied new object
underneath.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**Reference vs value is the same split as Java's primitives vs objects.**
Java's `int`/`double`/`boolean`/etc. are value types, everything else
(including boxed wrappers like `Integer`) is a reference type compared with
`==` by identity, same as JS. The mapping is close to 1:1 — the difference
is JS has far fewer primitive kinds, and no way to define your own value
type (no Java `record` with custom `equals`/`hashCode` — see below).

**No `.equals()`/`.hashCode()` to override.** In Java, a class opts into
value-style comparison by overriding `equals()` (and `hashCode()` to match).
JS objects have no such hook — `===` is always identity for objects, always,
with no way to customize it per type. If you want "two objects are equal if
their fields match," you write that comparison yourself (or use a library's
deep-equal function) every time; there's no interface to implement once.

**`.clone()` and copy constructors vs spread.** Java's `Object.clone()` is
notoriously a shallow copy by default (same pitfall as JS spread) and is
generally discouraged in favor of copy constructors or builders. JS's
`structuredClone()` is closer to what people usually *want* from `.clone()`
— a real deep copy — but only for data that's structured-clone-safe (plain
objects/arrays/Maps/Sets/dates — not functions, not class instances with
methods you care about keeping).

**Mutating vs non-mutating array methods vs Java's `List`.** Java's `List`
doesn't split methods this way — `add`/`remove`/`sort` all mutate the list
in place by default, and getting an immutable or a new-copy view takes an
explicit step (`List.copyOf(list)`, `Collections.unmodifiableList(list)`,
or building a new list via streams). JS arrays give you both mutating and
non-mutating versions of most common operations side by side on the same
type, and in UI code you specifically want the non-mutating ones almost
everywhere.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement each function. Run
`npm run test:watch -- lessons/06-objects-arrays-in-depth` and work until all tests are green.
