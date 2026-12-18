# Lesson 02 — Destructuring & spread/rest

Same `...` syntax, two opposite meanings depending on which side of an `=`
(or which side of a function call) it appears on. That's the part people
find confusing at first, so it's worth being explicit about it up front:

- **Destructuring** unpacks a value into named pieces.
- **Spread** (`...`) expands a value out into individual elements/properties.
- **Rest** (`...`) does the opposite — it gathers up whatever's left into one.

Rest only ever appears on the *receiving* end (a destructuring pattern or a
parameter list). Spread only ever appears on the *giving* end (inside an
array/object literal, or a function call). Same three dots, opposite job.

## Array destructuring

Pull values out of an array by position:

```js
const point = [10, 20];
const [x, y] = point;
// x === 10, y === 20

const [first, , third] = [1, 2, 3]; // skip an element with a blank slot
// first === 1, third === 3
```

**Where this shows up in React**: this *is* `useState`. The hook returns a
two-element array, and array destructuring is how you name the two pieces:
`const [count, setCount] = useState(0)`. The names are yours to choose
because it's positional, not because `useState` knows what you'll call
things.

## Object destructuring

Pull values out of an object by property name instead of position:

```js
const user = { name: "Ada", age: 36 };
const { name, age } = user;
// name === "Ada", age === 36

const { name: displayName } = user; // rename while destructuring
const { role = "guest" } = user;    // default if the property is missing/undefined
```

It also works directly in a function's parameter list, which is how you'll
see it most often in practice:

```js
function pluck({ name, age }) {
  return `${name} (${age})`;
}
pluck(user); // "Ada (36)"
```

**Where this shows up in React**: this is how almost every component reads
its props: `function Button({ variant = "primary", onClick })`. Destructuring
in the parameter list *and* a default value in the same spot is extremely
common.

## Rest in destructuring

Gather up "everything else" instead of naming each remaining item:

```js
const [head, ...tail] = [1, 2, 3, 4];
// head === 1, tail === [2, 3, 4]

const { password, ...publicFields } = user;
// publicFields has everything from `user` except `password`
```

**Where this shows up in React**: pulling a couple of named props out of a
component and forwarding the rest onto a DOM element, e.g.
`function Input({ label, ...rest }) { return <input {...rest} />; }` — very
common for wrapper components.

## Spread in arrays and objects

Expand a value's elements/properties into a new array or object literal:

```js
const combined = [...[1, 2], ...[3, 4]]; // [1, 2, 3, 4]
const merged = { ...{ a: 1, b: 2 }, ...{ b: 99 } }; // { a: 1, b: 99 } — later wins
```

Object spread is the standard way to do an **immutable update**: build a new
object that's a copy of the old one with one field changed, rather than
mutating the original.

```js
const updated = { ...user, age: 37 }; // new object; `user` itself is untouched
```

**Where this shows up in React**: this is the idiomatic way to update state —
`setUser({ ...user, age: 37 })` — because React decides whether to re-render
by comparing the *old* object reference to the *new* one, so mutating in
place wouldn't be noticed. Lesson 06 covers why that comparison works this
way.

## Rest parameters

In a function signature, `...` gathers any number of trailing arguments into
a real array:

```js
function sum(...nums) {
  return nums.reduce((total, n) => total + n, 0);
}
sum(1, 2, 3); // 6
```

This replaces the old `arguments` object, which looks array-like but isn't a
real array (no `.map`, `.reduce`, etc. without converting it first).

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**Rest parameters vs varargs.** `function sum(...nums)` is JS's answer to
Java's `int sum(int... nums)`. Same idea — the caller writes plain
comma-separated arguments, the function receives a real array/collection —
with one difference: Java varargs must be the *last* parameter and there's
only one type; JS rest params are also last-only, but since JS has no static
typing, nothing stops the array from holding mixed types (you just won't get
compiler help if you rely on them all being numbers).

**Spread vs "no operator for this" in Java.** Java has nothing built into the
language equivalent to array/object spread — you'd reach for
`Arrays.copyOf`, `System.arraycopy`, `Stream.concat`, a copy constructor, or
(for objects) a builder, a `with`-style method, or a library like Lombok's
`@Value`/`@With`, or `records` (Java 16+) which are immutable but still need
you to hand-write or generate the "copy with one field changed" logic. JS
gives you that behavior for free, generically, for any plain object.

**Destructuring vs pattern matching.** The closest thing Java has is *record
patterns* (Java 21): `if (obj instanceof Point(int x, int y)) { ... }` pulls
`x` and `y` out of a matched `Point` record, which is conceptually the same
move as `const { x, y } = point` in JS. The difference: Java's version is
tied to a specific declared type (`Point` must be a record with that exact
shape) and is checked at compile time; JS destructuring works on *any*
object with matching property names, checked at runtime — if the property
isn't there, you silently get `undefined` (or your default value) rather
than a compile error or an exception.

**No `equals`/`hashCode` angle here.** Destructuring and spread only look at
an object's own enumerable properties — there's no concept of a class
defining how it should be copied or compared. Lesson 06 covers what that
means for equality and copying more generally.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement each function. Run
`npm run test:watch -- lessons/02-destructuring-spread-rest` and work until all tests are green.
