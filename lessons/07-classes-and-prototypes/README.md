# Lesson 07 — Classes & prototypes (brief)

Marked lower-priority in the curriculum — most modern React code is
function-based, not class-based — but you'll still meet `class` syntax
reading other code and libraries, so it's worth being able to read it
comfortably.

## `class` syntax

```js
class Animal {
  #energy = 100; // private field — only accessible inside this class

  constructor(name) {
    this.name = name;
  }

  speak() {
    return `${this.name} makes a sound`;
  }

  rest() {
    this.#energy += 10;
    return this.#energy;
  }
}

const cat = new Animal("Tom");
cat.speak(); // "Tom makes a sound"
cat.#energy; // SyntaxError outside the class — private fields are enforced
```

## `extends` and `super`

```js
class Dog extends Animal {
  speak() {
    return `${super.speak()}, specifically a bark`;
  }
}

const rex = new Dog("Rex");
rex.speak(); // "Rex makes a sound, specifically a bark"
rex instanceof Animal; // true
```

`super.speak()` calls the parent class's version of the method — same idea
as Java's `super.speak()`. In a constructor, `super(...)` must be called
before you can use `this`, since it's what actually sets `this` up by
running the parent constructor.

## What `class` really is: prototypes

`class` is syntax sugar. Under the hood, JS objects find methods through a
**prototype chain** — every object has a hidden link to another object (its
"prototype"), and property/method lookups walk up that chain until they find
a match (or reach the end and return `undefined`):

```js
cat.speak(); // JS looks for `speak` on `cat` itself — not found
             // then on Animal.prototype — found, calls it with this = cat
```

You can see the chain directly:

```js
Object.getPrototypeOf(cat) === Animal.prototype; // true
Object.getPrototypeOf(rex) === Dog.prototype;      // true
Object.getPrototypeOf(Dog.prototype) === Animal.prototype; // true — the chain
```

This is why there's only ever **one copy** of each method in memory, shared
by every instance, no matter how many instances you create — `speak` lives
once on `Animal.prototype`, not copied onto every cat. Only `#energy` and
`name` are per-instance, because the constructor puts them directly on
`this`.

Before `class` existed (and still, under the hood), you could build the
exact same thing manually:

```js
function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return `${this.name} makes a sound`;
};
```

`class Animal { ... }` and this manual version produce equivalent objects —
`class` is just a cleaner, more Java-like way to write it.

**Where this shows up in React**: pre-Hooks React (before 2019) was
class-based — `class Button extends React.Component`, `this.state`,
`this.setState()`, lifecycle methods like `componentDidMount`. You'll still
run into this style in older codebases and tutorials; functionally it's the
same component model, just with `this`-based state instead of `useState`,
which is exactly why `this` binding (lesson 04) used to matter so much more
in React code than it does today.

<details>
<summary><strong>In depth: how this maps onto Java</strong></summary>

**Prototype chain vs Java's class hierarchy — dynamic vs fixed.** Java's
inheritance hierarchy is fixed at compile time: a class's superclass is
declared once and can't change. A JS object's prototype chain is a *live*
set of object references, changeable at runtime —
`Object.setPrototypeOf(obj, newProto)` can reassign it, and adding a method
to `Animal.prototype` after `cat` was created still makes it available on
`cat` (the lookup happens live, at call time, not baked in at construction).
This is rarely done in practice, but it's a real structural difference:
Java's hierarchy is a compile-time fact, JS's is a runtime, mutable object
graph that class syntax happens to manage for you.

**Single inheritance, no interfaces — but duck typing instead.** Like Java,
a JS class can only `extends` one parent. Unlike Java, there's no
`implements`/interface mechanism at all — JS doesn't check that an object
has a particular shape before you call a method on it; it just tries the
call and fails at runtime if the method isn't found anywhere on the
prototype chain. "Mixins" (borrowing behavior from multiple sources) are
done by manually copying methods onto a prototype, not through a
language-level interface construct.

**`#private` fields are genuinely enforced, unlike the "underscore
convention".** Older JS code marks fields private by convention only
(`this._energy`), with the language doing nothing to stop outside access —
similar to Python. The `#` syntax (added ES2022) is real, engine-enforced
privacy, closer to Java's `private` — accessing `#energy` from outside the
class is a `SyntaxError`, not just a style violation.

**No method overloading.** Java lets you define `speak()` and `speak(String
volume)` as two separate methods. JS has exactly one `speak` per prototype;
"overloading" is faked with default parameters or checking `arguments`/`typeof`
inside a single method body.

</details>

## Your turn

> Run all `npm` commands from the repo root (`learn-javascript/`), not from
> this lesson folder.

Open [`exercise.js`](./exercise.js) and implement the class hierarchy
described there. Run `npm run test:watch -- lessons/07-classes-and-prototypes` and work until all tests are
green.
