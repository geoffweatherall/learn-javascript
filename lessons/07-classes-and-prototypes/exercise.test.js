import { describe, it, expect } from "vitest";
import { Shape, Circle, Rectangle, BankAccount } from "./exercise.js";

describe("Circle", () => {
  it("is a Shape with the right name and area", () => {
    const circle = new Circle(2);
    expect(circle).toBeInstanceOf(Shape);
    expect(circle.name).toBe("Circle");
    expect(circle.area()).toBeCloseTo(12.566, 2);
  });

  it("describe() uses the overridden area()", () => {
    expect(new Circle(2).describe()).toBe("Circle: area 12.57");
  });
});

describe("Rectangle", () => {
  it("is a Shape with the right name and area", () => {
    const rect = new Rectangle(3, 4);
    expect(rect).toBeInstanceOf(Shape);
    expect(rect.name).toBe("Rectangle");
    expect(rect.area()).toBe(12);
  });
});

describe("BankAccount", () => {
  it("starts at the opening balance and tracks deposits/withdrawals", () => {
    const account = new BankAccount(100);
    expect(account.getBalance()).toBe(100);
    account.deposit(50);
    expect(account.getBalance()).toBe(150);
    account.withdraw(30);
    expect(account.getBalance()).toBe(120);
  });

  it("defaults the opening balance to 0", () => {
    expect(new BankAccount().getBalance()).toBe(0);
  });

  it("throws rather than allowing an overdraw", () => {
    const account = new BankAccount(10);
    expect(() => account.withdraw(20)).toThrow();
    expect(account.getBalance()).toBe(10);
  });

  it("does not expose balance as a plain property", () => {
    const account = new BankAccount(10);
    expect(account.balance).toBeUndefined();
  });
});
