---
title: "The infer Keyword"
track: advanced
order: 3
tags: [infer, conditional types]
starter: |
  // Use infer to extract types from complex structures

  // 1. Extract the return type of a function
  type MyReturnType<T> = ;

  // 2. Extract the first argument of a function
  type FirstArg<T> = ;

  // 3. Extract the element type from a readonly array
  type ElementOf<T> = ;

  // 4. Extract the value type from a Record
  type ValueOf<T> = ;

  // Test:
  function getUser() { return { name: "Alice", age: 30 }; }
  type R = MyReturnType<typeof getUser>;     // { name: string; age: number }
  type F = FirstArg<(id: number) => void>;   // number
  type E = ElementOf<readonly string[]>;     // string
  type V = ValueOf<{ a: 1; b: 2 }>;         // 1 | 2
solution: |
  type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

  type FirstArg<T> = T extends (first: infer F, ...rest: any[]) => any ? F : never;

  type ElementOf<T> = T extends readonly (infer E)[] ? E : never;

  type ValueOf<T> = T extends Record<any, infer V> ? V : never;

  function getUser() { return { name: "Alice", age: 30 }; }
  type R = MyReturnType<typeof getUser>;
  type F = FirstArg<(id: number) => void>;
  type E = ElementOf<readonly string[]>;
  type V = ValueOf<{ a: 1; b: 2 }>;
---

# The `infer` Keyword

`infer` is used **inside conditional types** to declare a type variable that TypeScript will figure out by matching a pattern.

## The pattern

```ts
type Unwrap<T> = T extends Promise<infer U> ? U : T;
```

Think of `infer U` as saying: "if `T` matches the shape `Promise<___>`, capture whatever `___` is into `U`."

## Function return types

```ts
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never;

type R = MyReturnType<() => string>; // string
```

## Function parameters

```ts
type FirstArg<T> = T extends (first: infer F, ...rest: any[]) => any ? F : never;

type F = FirstArg<(id: number) => void>; // number
```

## Array elements

```ts
type ElementOf<T> = T extends (infer E)[] ? E : never;

type E = ElementOf<string[]>; // string
```

## Multiple `infer` positions

You can extract multiple types at once:

```ts
type FunctionParts<T> = T extends (arg: infer A) => infer R
    ? { arg: A; return: R }
    : never;
```

## The task

Implement `MyReturnType`, `FirstArg`, `ElementOf`, and `ValueOf` using `infer`.
