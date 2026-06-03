---
title: "Flatten & UnwrapPromise"
track: patterns
order: 3
tags: [flattening, promises, recursion]
starter: |
  // Build utilities that unwrap nested structures

  // 1. Flatten — remove nesting from arrays: string[][] → string[]
  type Flatten<T> = ;

  // 2. UnwrapPromise — recursively unwrap Promises
  type UnwrapPromise<T> = ;

  // Test:
  type A = Flatten<string[][]>;           // string[]
  type B = Flatten<number[]>;             // number[]
  type C = UnwrapPromise<Promise<Promise<string>>>;  // string
  type D = UnwrapPromise<string>;         // string
  type E = UnwrapPromise<Promise<number>>; // number
solution: |
  type Flatten<T> = T extends Array<infer U> ? Flatten<U> : T;

  type UnwrapPromise<T> = T extends Promise<infer U> ? UnwrapPromise<U> : T;

  type A = Flatten<string[][]>;           // string
  type B = Flatten<number[]>;             // number
  type C = UnwrapPromise<Promise<Promise<string>>>;  // string
  type D = UnwrapPromise<string>;         // string
  type E = UnwrapPromise<Promise<number>>; // number
---

# Flatten & UnwrapPromise

Recursive conditional types can **un-nest** layered types like nested arrays or nested Promises.

## Flatten

Remove array nesting level by level:

```ts
type Flatten<T> = T extends Array<infer U> ? Flatten<U> : T;
```

How it works:
1. `string[][]` → `Array<infer U>` matches with `U = string[]` → recurse
2. `string[]` → `Array<infer U>` matches with `U = string` → recurse
3. `string` → not an array → return `string`

## UnwrapPromise

Recursively unwrap `Promise` layers:

```ts
type UnwrapPromise<T> = T extends Promise<infer U> ? UnwrapPromise<U> : T;
```

This is similar to TypeScript's built-in `Awaited<T>` type.

## Why recursion works here

These types work because each recursive call **simplifies** the type. TypeScript recurses until the conditional no longer matches, then returns the base case.

## Practical uses

- `Flatten` — normalizing API responses that return nested arrays
- `UnwrapPromise` — extracting the final value type from async chains
- `DeepReadonly` — making nested objects immutable (previous lesson)

## The task

Implement `Flatten` and `UnwrapPromise` as recursive conditional types.
