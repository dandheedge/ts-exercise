---
title: "Mapped Types"
track: advanced
order: 1
tags: [mapped types, keyof]
starter: |
  // Build your own Partial<T> from scratch using a mapped type

  type MyPartial<T> = {
    // use a mapped type to make each property optional
  };

  // Test it
  type User = {
    name: string;
    age: number;
    email: string;
  };

  const update: MyPartial<User> = { name: "Alice" };

  // Bonus: build a type that makes specific keys optional
  type PartialBy<T, K extends keyof T> = {
    // implement using Pick + Omit + MyPartial
  };
solution: |
  type MyPartial<T> = {
    [K in keyof T]?: T[K];
  };

  type User = {
    name: string;
    age: number;
    email: string;
  };

  const update: MyPartial<User> = { name: "Alice" };

  type PartialBy<T, K extends keyof T> = Omit<T, K> & MyPartial<Pick<T, K>>;

  type UpdateUser = PartialBy<User, "age" | "email">;
  const partial: UpdateUser = { name: "Bob" };
---

# Mapped Types

Mapped types let you **transform every property** of an existing type using a formula.

## The syntax

```ts
type MyPartial<T> = {
  [K in keyof T]?: T[K];
};
```

Breaking it down:
- `keyof T` — gets all keys of `T` as a union
- `[K in keyof T]` — iterates over each key
- `T[K]` — gets the value type for that key
- `?` — makes the property optional

## Common transformations

```ts
// Make all properties readonly
type MyReadonly<T> = { readonly [K in keyof T]: T[K] };

// Make all properties required
type MyRequired<T> = { [K in keyof T]-?: T[K] };

// Make all properties nullable
type Nullable<T> = { [K in keyof T]: T[K] | null };
```

## Remapping with `as`

You can rename or filter keys using `as`:

```ts
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

// { getName: () => string; getAge: () => number }
```

## The task

Build `MyPartial<T>` from scratch. Then create `PartialBy<T, K>` that makes only specific keys optional.
