// Lesson 04 — Functions, closures & `this`
//
// Fill in each function below so its test in exercise.test.js passes.
// Try working from the description and the README before peeking at the
// test file.

// 1. Return an object { push, pop, size } backed by an array that's only
//    reachable through these three functions (a closure, not a property).
//    const s = createStack(); s.push(1); s.push(2); s.size() -> 2; s.pop() -> 2
export function createStack() {
  let stack = [];
  return {
    push : (element) => stack.push(element),
    pop : () => stack.pop(),
    size : () => stack.length
  }
}

// 2. Return an object { get, toggle } wrapping a boolean that starts at
//    `initial`. toggle() flips it and returns the new value; get() just
//    reads the current value without changing it.
//    const t = createToggle(); t.get() -> false; t.toggle() -> true; t.get() -> true
export function createToggle(initial = false) {
  let value = initial;
  return {
    get: () => value,
    toggle: () => {
      value = !value;
      return value;
    }
  };
}

// 3. Return an object with a `count` property starting at 0, and a
//    `getIncrementer()` method that returns a *new function* which, when
//    called later — even fully detached from the object — increments and
//    returns this object's count. (This only works if getIncrementer
//    returns an arrow function, so it captures `this` from the surrounding
//    call rather than from wherever the returned function is eventually
//    invoked.)
//    const obj = makeCounterObject();
//    const inc = obj.getIncrementer();
//    inc(); inc();
//    obj.count -> 2
export function makeCounterObject() {
  return {
    count : 0,
    getIncrementer() {
      return () => ++this.count;
    },

  
    } 
  } 


// 4. Use Function.prototype.bind to return a version of `fn` permanently
//    bound to `thisArg`, so calling it later — detached, with no receiver —
//    still sees the right `this`.
//    function getValue() { return this.value; }
//    const bound = bindThis(getValue, { value: 42 });
//    bound() -> 42
export function bindThis(fn, thisArg) {
  return fn.bind(thisArg);
}

// 5. This is the "mutable box" pattern from the README's Advanced closures
//    section — the plain-JS mechanism behind a React ref. Return an object
//    { getValue, setValue, makeGetter }:
//      - getValue()/setValue(v) read/write a value held in a closure
//        (don't put it on a public property — keep it private, as in
//        createStack/createToggle above).
//      - makeGetter() returns a NEW function that always reads the CURRENT
//        value — even if it's called after later setValue() calls changed
//        it. It must close over the same mutable storage that
//        getValue/setValue use, NOT copy the value out at creation time.
//    const ref = createRef(0);
//    const getter = ref.makeGetter();
//    getter()        -> 0
//    ref.setValue(5);
//    getter()        -> 5   (same getter function, sees the live update)
export function createRef(initialValue) {
  let box = {
    value : initialValue
  } ;
  return {
    getValue : () => box.value,
    setValue : (newValue) => box.value = newValue,
    makeGetter() {
      return this.getValue;
    } 
  }
}
