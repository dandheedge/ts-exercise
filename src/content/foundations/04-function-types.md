---
title: "Function Types"
track: foundations
order: 4
tags: [functions, types]
starter: |
  // Add proper type annotations to these functions

  function greet(name) {
    return `Hello, ${name}`;
  }

  function add(a, b) {
    return a + b;
  }

  // This function doesn't return anything — annotate it properly
  function log(message) {
    console.log(message);
  }

  // Make this function's parameter optional with a default value
  function welcome(name, greeting) {
    return `${greeting}, ${name}!`;
  }

  // Type this arrow function
  const multiply = (a, b) => a * b;
solution: |
  function greet(name: string): string {
    return `Hello, ${name}`;
  }

  function add(a: number, b: number): number {
    return a + b;
  }

  function log(message: string): void {
    console.log(message);
  }

  function welcome(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}!`;
  }

  const multiply = (a: number, b: number): number => a * b;
---

# Function Types

Every function has **input types** (parameters) and an **output type** (return value). TypeScript lets you annotate both.

## Parameter types

```ts
function greet(name: string): string {
  return `Hello, ${name}`;
}
```

## Return types

TypeScript can infer return types, but explicit annotations are useful for public APIs:

```ts
function add(a: number, b: number): number {
  return a + b;
}
```

## Void

When a function doesn't return anything, its return type is `void`:

```ts
function log(message: string): void {
  console.log(message);
}
```

## Optional & default parameters

```ts
function welcome(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}!`;
}

welcome("Alice");              // "Hello, Alice!"
welcome("Alice", "Hey");      // "Hey, Alice!"
```

## The task

Add type annotations to every function: parameters, return types, and make `greeting` in `welcome` optional with a default value.
