---
title: "Narrowing & Type Guards"
track: intermediate
order: 2
tags: [narrowing, type guards]
starter: |
  // Implement type guards for this discriminated union

  type Shape =
    | { kind: "circle"; radius: number }
    | { kind: "rectangle"; width: number; height: number }
    | { kind: "triangle"; base: number; height: number };

  function area(shape: Shape): number {
    // Use narrowing to compute the correct area for each shape
    return 0;
  }

  function describe(shape: Shape): string {
    // Return a description like "circle with radius 5"
    return "";
  }
solution: |
  type Shape =
    | { kind: "circle"; radius: number }
    | { kind: "rectangle"; width: number; height: number }
    | { kind: "triangle"; base: number; height: number };

  function area(shape: Shape): number {
    switch (shape.kind) {
      case "circle":
        return Math.PI * shape.radius ** 2;
      case "rectangle":
        return shape.width * shape.height;
      case "triangle":
        return (shape.base * shape.height) / 2;
    }
  }

  function describe(shape: Shape): string {
    switch (shape.kind) {
      case "circle":
        return `circle with radius ${shape.radius}`;
      case "rectangle":
        return `rectangle ${shape.width}x${shape.height}`;
      case "triangle":
        return `triangle base ${shape.base} height ${shape.height}`;
    }
  }
---

# Narrowing & Type Guards

**Narrowing** is how TypeScript refines a type within a conditional branch. Type guards are the conditions that trigger narrowing.

## `typeof` guards

```ts
function pad(value: string | number): string {
  if (typeof value === "number") {
    return value.toFixed(2); // narrowed to number
  }
  return value; // narrowed to string
}
```

## `in` operator

Checks if a property exists on an object:

```ts
if ("radius" in shape) {
  // shape has radius
}
```

## `instanceof` guards

```ts
function format(value: Date | string): string {
  if (value instanceof Date) {
    return value.toISOString();
  }
  return value;
}
```

## Discriminated unions with `switch`

The most powerful pattern — a shared literal field acts as the discriminant:

```ts
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle": return Math.PI * shape.radius ** 2;
    case "square": return shape.size ** 2;
  }
}
```

TypeScript guarantees exhaustiveness — if you add a new variant, it will flag missing cases.

## The task

Implement `area()` and `describe()` using switch-based narrowing on the `kind` discriminant.
