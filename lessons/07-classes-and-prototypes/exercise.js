// Lesson 07 — Classes & prototypes
//
// Fill in the marked pieces below so the tests in exercise.test.js pass.

// `Shape` is complete — read it, don't change it. `describe()` calls
// `this.area()`, which each subclass overrides.
export class Shape {
  constructor(name) {
    this.name = name;
  }

  area() {
    throw new Error("subclasses must implement area()");
  }

  describe() {
    return `${this.name}: area ${this.area().toFixed(2)}`;
  }
}

// 1. Extend Shape. The constructor takes a radius and must call
//    super("Circle"). Implement area() as pi * radius^2.
//    new Circle(2).area() -> ~12.566
export class Circle extends Shape {
  constructor(radius) {
    throw new Error("not implemented");
  }

  area() {
    throw new Error("not implemented");
  }
}

// 2. Extend Shape. The constructor takes width and height and must call
//    super("Rectangle"). Implement area() as width * height.
//    new Rectangle(3, 4).area() -> 12
export class Rectangle extends Shape {
  constructor(width, height) {
    throw new Error("not implemented");
  }

  area() {
    throw new Error("not implemented");
  }
}

// 3. A class with a real private field (#balance, not this.balance) so it
//    can only be read/changed through these methods. withdraw() should
//    throw an Error (any message) if the amount would overdraw the account.
export class BankAccount {
  constructor(openingBalance = 0) {
    throw new Error("not implemented");
  }

  getBalance() {
    throw new Error("not implemented");
  }

  deposit(amount) {
    throw new Error("not implemented");
  }

  withdraw(amount) {
    throw new Error("not implemented");
  }
}
