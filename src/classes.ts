import { it, eq, log } from "./testing";

log("<h2>CLASSES</h2>");

// TASK: Complete refactoring of Shape App with OOP and classes

// 1) Implement classes for each Shape type (Square, Triangle)

// 2) Add constructors, methods calculateArea() and draw() for each class

abstract class Shape {
  abstract calculateArea(): number;
  private _color: string = "";

  draw() {
    let className = Object.getPrototypeOf(this).constructor.name;
    log("Drawing " + className);
    log("With color " + this._color);
  }

  setColor(color: string): this {
    this._color = color;
    return this;
  }

  static createShape(
    kind: "circle" | "square",
    second: number,
    third?: number
  ) {
    if (kind === "circle") return new Circle(second);
    throw Error("unknown type");
  }
}

class Circle extends Shape {
  private _radius: number;

  constructor(radius: number) {
    super();
    this._radius = radius;
  }

  override draw() {
    super.draw();
    log("With radius: " + this.radius);
  }

  calculateArea(): number {
    return this.radius ** 2 * Math.PI;
  }

  set radius(radius) {
    if (radius <= 0) throw Error("radious should be positive");
    this._radius = radius;
  }
  get radius() {
    return this._radius;
  }
}

// 3) add support of Square and Triangle to the static method createShape

let s = Shape.createShape("circle", 5);
s.calculateArea();

// 4) Use shape methods to create Square and Triangle shapes,
// set color and draw, and calculate areas
let shape = Shape.createShape("circle", 10);
shape.setColor("blue").draw();
log(shape.calculateArea());

// 5) Implement sideLength getter and setter for Square
// add tests for sideLength (sideLength should not be negative)

it("set radius to 0 with exception", () => {
  try {
    shape.radius = 0; // should throw exception
  } catch (e) {
    return true;
  }
  return false;
});

it("set radius to 3 with no exception", () => {
  shape.radius = 3; // should not throw exception
  return shape.radius == 3;
});
