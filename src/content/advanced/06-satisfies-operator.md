---
title: "The satisfies Operator"
track: advanced
order: 6
tags: [satisfies, type narrowing]
starter: |
  // Use `satisfies` to validate a type without widening

  // Without satisfies, this loses the literal types:
  const config: Record<string, { port: number; host: string }> = {
    api: { port: 3000, host: "localhost" },
    db: { port: 5432, host: "db.internal" },
  };

  // config.api.port is number (widened) — we lost the literal 3000

  // Rewrite using `satisfies` to keep the literal types:
  const typedConfig = {
    api: { port: 3000, host: "localhost" },
    db: { port: 5432, host: "db.internal" },
  } satisfies Record<string, { port: number; host: string }>;

  // Now verify: typedConfig.api.port should be 3000 (literal), not number
solution: |
  const config = {
    api: { port: 3000, host: "localhost" },
    db: { port: 5432, host: "db.internal" },
  } satisfies Record<string, { port: number; host: string }>;

  // config.api.port is 3000 (literal type preserved!)
  // config.db.host is "db.internal" (literal type preserved!)

  // Validation still works — change port to a string and it errors:
  // const bad = { api: { port: "3000" } } satisfies Record<string, { port: number; host: string }>;
---

# The `satisfies` Operator

`satisfies` validates that a value matches a type **without widening** the inferred type. It's the best of both worlds: type checking + type preservation.

## The problem it solves

```ts
// Type annotation WIDENS the type
const config: Record<string, { port: number }> = {
  api: { port: 3000 },
};
config.api.port; // number — we lost the literal 3000
```

## The solution

```ts
const config = {
  api: { port: 3000 },
} satisfies Record<string, { port: number }>;

config.api.port; // 3000 — literal preserved!
```

## When to use it

1. **Config objects** — validate structure, keep literal values
2. **Constants** — ensure correctness, preserve narrow types
3. **Mapped objects** — check the overall shape, keep individual types

## `satisfies` vs `: Type`

| Behavior | `: Type` | `satisfies Type` |
|----------|----------|-------------------|
| Validates shape | Yes | Yes |
| Preserves literal types | No (widens) | Yes |
| Can be reassigned | Yes (to wider type) | No (stays narrow) |
| Allows extra properties | Depends | No |

## The task

Rewrite the config object using `satisfies` to preserve literal types while still validating against the expected shape.
