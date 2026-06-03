---
title: "Optional Chaining & Non-null Assertion"
track: intermediate
order: 3
tags: [optional chaining, null, undefined]
starter: |
  type Config = {
    database?: {
      host?: string;
      port?: number;
    };
    logging?: {
      level?: "debug" | "info" | "error";
    };
  };

  function getConfig(): Config | undefined {
    return undefined;
  }

  // Safely access nested properties using optional chaining
  // 1. Get the database host, defaulting to "localhost"
  // 2. Get the logging level, defaulting to "info"
  // 3. Get the port as a number (non-null assertion — dangerous!)

  const config = getConfig();
  const host = ;       // safe with default
  const level = ;      // safe with default
  const port = ;       // use non-null assertion
solution: |
  type Config = {
    database?: {
      host?: string;
      port?: number;
    };
    logging?: {
      level?: "debug" | "info" | "error";
    };
  };

  function getConfig(): Config | undefined {
    return undefined;
  }

  const config = getConfig();
  const host = config?.database?.host ?? "localhost";
  const level = config?.logging?.level ?? "info";
  const port = config!.database!.port!; // non-null assertion — crashes if null!
---

# Optional Chaining & Non-null Assertion

These operators handle the "maybe null/undefined" problem — but with very different safety guarantees.

## Optional chaining (`?.`)

Safely access deeply nested properties. Short-circuits to `undefined` if any link is nullish:

```ts
const host = config?.database?.host; // string | undefined
```

Each `?.` returns `undefined` instead of crashing. Chain as deep as you need.

## Nullish coalescing (`??`)

Provides a default when the left side is `null` or `undefined`:

```ts
const host = config?.database?.host ?? "localhost"; // string
```

Unlike `||`, `??` only triggers on `null`/`undefined` — not `0` or `""`.

## Non-null assertion (`!`)

Tells TypeScript "trust me, this is not null":

```ts
const port = config!.database!.port!; // number (not number | undefined)
```

**This is a lie you tell the compiler.** If the value is actually null, your code crashes at runtime. Use it only when you have external knowledge TypeScript doesn't.

## Comparison

| Operator | Runtime behavior | Type result |
|----------|-----------------|-------------|
| `?.` | Returns `undefined` | Widens to `T \| undefined` |
| `??` | Falls back to default | Narrows to non-null |
| `!` | No runtime check | Removes `undefined` from type |

## The task

Use optional chaining + nullish coalescing for safe access, and non-null assertion for the dangerous path.
