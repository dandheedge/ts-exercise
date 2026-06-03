---
title: "Type Inference"
track: foundations
order: 2
tags: [types, inference]
starter: |
  // Predict the inferred types. Then add explicit annotations to confirm.
  let greeting = "Hello, world";
  let count = 10;
  let items = [1, 2, 3];
  let mixed = [1, "two", true];

  // Fix this: TypeScript inferred 'string', but we want to reassign a number
  let flexible = "initial";
  flexible = 42;
solution: |
  let greeting: string = "Hello, world";
  let count: number = 10;
  let items: number[] = [1, 2, 3];
  let mixed: (string | number | boolean)[] = [1, "two", true];

  // Use a union type when you need flexibility
  let flexible: string | number = "initial";
  flexible = 42;
---

# Type Inference

TypeScript is smart enough to **figure out types on its own** in many cases. You don't always need explicit annotations.

## How inference works

When you initialize a variable, TypeScript infers the type from the value:

```ts
let name = "Alice";    // inferred as string
let age = 30;          // inferred as number
let active = true;     // inferred as boolean
```

These are **locked in** — once inferred, you can't assign a different type:

```ts
let name = "Alice";
name = 42; // Error: Type 'number' is not assignable to type 'string'
```

## Arrays

Arrays are inferred from their contents:

```ts
let scores = [90, 85, 92];       // number[]
let names = ["Alice", "Bob"];     // string[]
let mixed = [1, "two", true];    // (string | number | boolean)[]
```

## When to annotate

Use explicit annotations when:
- The variable starts as `undefined` or `null`
- You want a **union type** (e.g. `string | number`)
- The inferred type is too narrow or too wide

## The task

Add type annotations to each variable to confirm what TypeScript inferred. Then fix `flexible` so it accepts both strings and numbers.
