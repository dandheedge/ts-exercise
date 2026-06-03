---
title: "Arrays, Tuples & Enums"
track: foundations
order: 3
tags: [arrays, tuples, enums]
starter: |
  // 1. Create a tuple for an RGB color: [number, number, number]
  // 2. Create an enum for UserStatus with Active, Inactive, Suspended
  // 3. Use both together in a typed object

  type User = {
    name: string;
    status: ; // use your enum here
    favoriteColor: ; // use your tuple here
  };

  const user: User = {
    name: "Alice",
    status: ,
    favoriteColor: [255, 100, 50],
  };
solution: |
  enum UserStatus {
    Active = "ACTIVE",
    Inactive = "INACTIVE",
    Suspended = "SUSPENDED",
  }

  type RGB = [number, number, number];

  type User = {
    name: string;
    status: UserStatus;
    favoriteColor: RGB;
  };

  const user: User = {
    name: "Alice",
    status: UserStatus.Active,
    favoriteColor: [255, 100, 50],
  };
---

# Arrays, Tuples & Enums

Beyond primitives, TypeScript gives you tools to model **collections** and **named constants**.

## Arrays

Arrays hold items of one type:

```ts
const numbers: number[] = [1, 2, 3];
const names: Array<string> = ["Alice", "Bob"]; // alternative syntax
```

## Tuples

Tuples are **fixed-length arrays** where each position has a known type:

```ts
const coordinate: [number, number] = [48.8566, 2.3522];
const entry: [string, number] = ["score", 95];
```

They're useful for pairs, triples, and other fixed-shape data.

## Enums

Enums give you **named constants** — a set of related values:

```ts
enum Direction {
  Up = "UP",
  Down = "DOWN",
  Left = "LEFT",
  Right = "RIGHT",
}

const move: Direction = Direction.Up;
```

String enums (shown above) are recommended over numeric enums for clarity and safety.

## The task

Create an `RGB` tuple type, a `UserStatus` enum, and wire them into a typed `User` object.
