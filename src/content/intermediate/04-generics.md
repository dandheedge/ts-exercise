---
title: "Generics"
track: intermediate
order: 4
tags: [generics]
starter: |
  // Build generic utility functions

  // 1. A function that wraps any value in an object with a success flag
  function wrap<T>(value: T) {
    // return { success: true, data: value }
  }

  // 2. A function that safely gets a value from a Map, with a fallback
  function getOrDefault<K, V>(map: Map<K, V>, key: K, fallback: V): V {
    // implement
  }

  // 3. A generic stack class
  class Stack<T> {
    // implement push, pop, and peek
  }

  // Test your implementations:
  const wrapped = wrap("hello");
  const scores = new Map<string, number>();
  const stack = new Stack<number>();
solution: |
  function wrap<T>(value: T): { success: true; data: T } {
    return { success: true, data: value };
  }

  function getOrDefault<K, V>(map: Map<K, V>, key: K, fallback: V): V {
    return map.get(key) ?? fallback;
  }

  class Stack<T> {
    private items: T[] = [];

    push(item: T): void {
      this.items.push(item);
    }

    pop(): T | undefined {
      return this.items.pop();
    }

    peek(): T | undefined {
      return this.items[this.items.length - 1];
    }
  }

  const wrapped = wrap("hello");
  const scores = new Map<string, number>();
  scores.set("alice", 95);
  const score = getOrDefault(scores, "bob", 0);

  const stack = new Stack<number>();
  stack.push(1);
  stack.push(2);
---

# Generics

Generics let you write **reusable code that works with any type** while preserving full type safety.

## Generic functions

```ts
function identity<T>(value: T): T {
  return value;
}

const num = identity(42);     // T inferred as number
const str = identity("hi");   // T inferred as string
```

TypeScript infers `T` from the argument. You can also specify it explicitly: `identity<string>("hi")`.

## Multiple type parameters

```ts
function pair<A, B>(first: A, second: B): [A, B] {
  return [first, second];
}
```

## Generic constraints (`extends`)

Limit what types are accepted:

```ts
function getLength<T extends { length: number }>(item: T): number {
  return item.length;
}

getLength("hello");    // works — strings have length
getLength([1, 2, 3]);  // works — arrays have length
getLength(42);         // error — numbers don't have length
```

## Generic classes

```ts
class Box<T> {
  constructor(private value: T) {}
  get(): T { return this.value; }
}
```

## The task

Implement `wrap`, `getOrDefault`, and a generic `Stack` class with `push`, `pop`, and `peek` methods.
