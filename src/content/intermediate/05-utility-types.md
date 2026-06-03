---
title: "Utility Types"
track: intermediate
order: 5
tags: [utility types, partial, required, pick, omit]
starter: |
  type User = {
    id: number;
    name: string;
    email: string;
    age: number;
    role: "admin" | "user";
  };

  // 1. Create an UpdateDTO where all fields are optional (for PATCH requests)
  type UpdateUser = ; // use a utility type

  // 2. Create a PublicUser that omits the email
  type PublicUser = ; // use a utility type

  // 3. Create a UserPreview with only id and name
  type UserPreview = ; // use a utility type

  // 4. Make all User fields readonly
  type FrozenUser = ; // use a utility type

  // Test:
  const update: UpdateUser = { name: "Alice" };
  const preview: UserPreview = { id: 1, name: "Bob" };
  const frozen: FrozenUser = { id: 1, name: "Carol", email: "c@c.com", age: 25, role: "user" };
  // frozen.name = "Dave"; // should error
solution: |
  type User = {
    id: number;
    name: string;
    email: string;
    age: number;
    role: "admin" | "user";
  };

  type UpdateUser = Partial<User>;
  type PublicUser = Omit<User, "email">;
  type UserPreview = Pick<User, "id" | "name">;
  type FrozenUser = Readonly<User>;

  const update: UpdateUser = { name: "Alice" };
  const preview: UserPreview = { id: 1, name: "Bob" };
  const frozen: FrozenUser = { id: 1, name: "Carol", email: "c@c.com", age: 25, role: "user" };
  // frozen.name = "Dave"; // Error: cannot assign to 'name' because it is read-only
---

# Utility Types

TypeScript includes built-in utility types that **transform existing types** into new ones.

## The essentials

| Utility | What it does | Example |
|---------|-------------|---------|
| `Partial<T>` | All fields optional | Update payloads |
| `Required<T>` | All fields required | Validate inputs |
| `Readonly<T>` | All fields immutable | Frozen objects |
| `Pick<T, K>` | Select specific fields | API projections |
| `Omit<T, K>` | Remove specific fields | Hide sensitive data |
| `Record<K, V>` | Object with key-value map | Dictionaries |

## Partial

Makes every property optional — perfect for update/patch operations:

```ts
type User = { name: string; age: number };
type UpdateUser = Partial<User>;

const update: UpdateUser = { name: "Alice" }; // age is optional
```

## Pick & Omit

```ts
type UserPreview = Pick<User, "id" | "name">;    // keep only these
type PublicUser = Omit<User, "email">;            // remove email
```

## Readonly

```ts
type FrozenUser = Readonly<User>;
const user: FrozenUser = { name: "Alice", age: 30 };
user.name = "Bob"; // Error!
```

## The task

Use utility types to create `UpdateUser` (all optional), `PublicUser` (no email), `UserPreview` (only id + name), and `FrozenUser` (all readonly).
