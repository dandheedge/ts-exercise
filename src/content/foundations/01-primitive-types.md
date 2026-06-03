---
title: "Primitive Types"
track: foundations
order: 1
tags: [types, primitives]
starter: |
  // Fix the type errors below
  let age: number = "twenty";
  let name: string = 42;
  let active: boolean = "yes";
  let nothing: null = undefined;
solution: |
  let age: number = 20;
  let name: string = "Alice";
  let active: boolean = true;
  let nothing: null = null;
---

# Primitive Types

TypeScript adds **static type annotations** to JavaScript variables. When you declare a variable with a type, TypeScript ensures only compatible values are assigned.

## The core primitives

| Type | Values | Example |
|------|--------|---------|
| `string` | Text data | `"hello"` |
| `number` | All numbers (int + float) | `42`, `3.14` |
| `boolean` | `true` or `false` | `true` |
| `null` | Intentional absence | `null` |
| `undefined` | Not yet assigned | `undefined` |
| `symbol` | Unique identifiers | `Symbol("id")` |
| `bigint` | Large integers | `100n` |

## Type annotations

You explicitly tell TypeScript what a variable should hold:

```ts
let username: string = "Alice";
let score: number = 95;
let isAdmin: boolean = true;
```

If you assign the wrong type, TypeScript flags it immediately:

```ts
let age: number = "twenty"; // Error: Type 'string' is not assignable to type 'number'
```

## The task

Fix each variable declaration so the types match the values — no errors should remain.
