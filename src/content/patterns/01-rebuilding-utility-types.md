---
title: "Rebuilding Utility Types"
track: patterns
order: 1
tags: [utility types, from scratch]
starter: |
  // Rebuild TypeScript's built-in utility types from scratch

  // 1. MyPartial — make all properties optional
  type MyPartial<T> = ;

  // 2. MyRequired — make all properties required
  type MyRequired<T> = ;

  // 3. MyReadonly — make all properties readonly
  type MyReadonly<T> = ;

  // 4. MyPick — select specific properties
  type MyPick<T, K extends keyof T> = ;

  // 5. MyOmit — remove specific properties
  type MyOmit<T, K extends keyof T> = ;

  // Test with:
  type User = { name: string; age: number; email: string };
  type PartialUser = MyPartial<User>;
  type RequiredUser = MyRequired<{ name?: string }>;
  type ReadonlyUser = MyReadonly<User>;
  type NameOnly = MyPick<User, "name">;
  type NoEmail = MyOmit<User, "email">;
solution: |
  type MyPartial<T> = { [K in keyof T]?: T[K] };

  type MyRequired<T> = { [K in keyof T]-?: T[K] };

  type MyReadonly<T> = { readonly [K in keyof T]: T[K] };

  type MyPick<T, K extends keyof T> = { [P in K]: T[P] };

  type MyOmit<T, K extends keyof T> = { [P in keyof T as P extends K ? never : P]: T[P] };

  type User = { name: string; age: number; email: string };
  type PartialUser = MyPartial<User>;
  type RequiredUser = MyRequired<{ name?: string }>;
  type ReadonlyUser = MyReadonly<User>;
  type NameOnly = MyPick<User, "name">;
  type NoEmail = MyOmit<User, "email">;
---

# Rebuilding Utility Types

Understanding how built-in utility types work under the hood demystifies TypeScript's type system.

## The building blocks

Every utility type is just a combination of:
- **Mapped types** — `[K in keyof T]`
- **Conditional types** — `T extends U ? X : Y`
- **Key remapping** — `[K in keyof T as ...]`
- **Modifiers** — `?`, `-?`, `readonly`

## MyPartial

```ts
type MyPartial<T> = { [K in keyof T]?: T[K] };
```

Iterate all keys, add `?` to make each optional.

## MyRequired

```ts
type MyRequired<T> = { [K in keyof T]-?: T[K] };
```

The `-?` modifier **removes** optionality.

## MyPick

```ts
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
```

Only iterate over the selected keys.

## MyOmit

```ts
type MyOmit<T, K extends keyof T> = {
  [P in keyof T as P extends K ? never : P]: T[P]
};
```

Iterate all keys, but **filter out** the omitted ones using key remapping with `never`.

## The task

Implement all five utility types from scratch: `MyPartial`, `MyRequired`, `MyReadonly`, `MyPick`, and `MyOmit`.
