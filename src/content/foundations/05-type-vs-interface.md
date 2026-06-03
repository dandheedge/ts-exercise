---
title: "type vs interface"
track: foundations
order: 5
tags: [types, interfaces]
starter: |
  // Demonstrate the key differences between type and interface

  // 1. Create a User type and an Admin interface
  // 2. Extend both (type uses &, interface uses extends)
  // 3. Show that interfaces can be merged, types cannot

  type User = {
    name: string;
    age: number;
  };

  // Extend User using intersection
  type PowerUser = User & {
    role: string;
  };

  // Create an equivalent Person interface and extend it
  // Try to merge an interface (declare it twice)
solution: |
  type User = {
    name: string;
    age: number;
  };

  type PowerUser = User & {
    role: string;
  };

  interface Person {
    name: string;
    age: number;
  }

  interface Admin extends Person {
    role: string;
    permissions: string[];
  }

  // Interfaces merge — this adds `email` to Person
  interface Person {
    email: string;
  }

  const admin: Admin = {
    name: "Alice",
    age: 30,
    role: "admin",
    permissions: ["read", "write"],
  };

  // admin already requires email due to the merged Person interface!
  // This is why Admin is a cleaner pattern for extensible objects.
---

# `type` vs `interface`

Both define object shapes, but they have important differences.

## Quick comparison

| Feature | `type` | `interface` |
|---------|--------|-------------|
| Object shapes | Yes | Yes |
| Union types | `type A = B \| C` | No |
| Intersection | `A & B` | `extends` |
| Declaration merging | No | Yes |
| Primitives | `type ID = string` | No |
| Computed properties | `[K in T]` | No |

## When to use `type`

```ts
type ID = string | number;
type Result<T> = { data: T; error: null } | { data: null; error: string };
```

Use `type` for unions, intersections, mapped types, and utility aliases.

## When to use `interface`

```ts
interface User {
  name: string;
  age: number;
}

// Clean extension syntax
interface Admin extends User {
  role: string;
}
```

Use `interface` for object shapes that might be extended or merged — especially in library APIs.

## Declaration merging

Interfaces with the same name **merge** automatically:

```ts
interface Config {
  host: string;
}
interface Config {
  port: number;
}
// Config now has both host and port
```

This is powerful for plugin systems but dangerous if unintentional.

## The task

Create a `Person` interface and extend it into an `Admin`. Demonstrate declaration merging by adding a second `Person` interface block.
