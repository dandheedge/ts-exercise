---
title: "Conditional Types"
track: advanced
order: 2
tags: [conditional types, extends]
starter: |
  // Build conditional utility types

  // 1. IsString — returns true if T is string, false otherwise
  type IsString<T> = ;

  // 2. UnwrapArray — if T is an array, get the element type; otherwise return T
  type UnwrapArray<T> = ;

  // 3. UnwrapPromise — if T is a Promise, get the resolved type
  type UnwrapPromise<T> = ;

  // Test:
  type A = IsString<string>;       // should be true
  type B = IsString<number>;       // should be false
  type C = UnwrapArray<string[]>;  // should be string
  type D = UnwrapPromise<Promise<number>>; // should be number
solution: |
  type IsString<T> = T extends string ? true : false;

  type UnwrapArray<T> = T extends Array<infer U> ? U : T;

  type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

  type A = IsString<string>;       // true
  type B = IsString<number>;       // false
  type C = UnwrapArray<string[]>;  // string
  type D = UnwrapPromise<Promise<number>>; // number
---

# Conditional Types

Conditional types are **if/else for types** — they choose a type based on a condition.

## The syntax

```ts
type IsString<T> = T extends string ? true : false;

type A = IsString<"hello">; // true
type B = IsString<42>;      // false
```

`T extends U ? X : Y` checks if `T` is assignable to `U`. If yes, the result is `X`. Otherwise, `Y`.

## Distributive behavior

When `T` is a **bare type parameter** checked against a union, the conditional **distributes**:

```ts
type ToArray<T> = T extends unknown ? T[] : never;

type Result = ToArray<string | number>; // string[] | number[]
```

Each member of the union is tested independently.

## `infer` in conditionals

Use `infer` to **extract a type from a pattern**:

```ts
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type R = UnwrapPromise<Promise<string>>; // string
type S = UnwrapPromise<string>;          // string (no unwrap needed)
```

## Common patterns

```ts
type NonNullable<T> = T extends null | undefined ? never : T;
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
```

## The task

Implement `IsString`, `UnwrapArray`, and `UnwrapPromise` using conditional types.
