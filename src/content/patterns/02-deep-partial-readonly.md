---
title: "DeepPartial & DeepReadonly"
track: patterns
order: 2
tags: [deep types, recursion]
starter: |
  // Build recursive versions of Partial and Readonly

  type DeepPartial<T> = {
    // Make all properties optional, recursively for nested objects
  };

  type DeepReadonly<T> = {
    // Make all properties readonly, recursively for nested objects
  };

  // Test with a deeply nested type:
  type Config = {
    server: {
      port: number;
      host: string;
      ssl: {
        cert: string;
        key: string;
      };
    };
    features: {
      auth: boolean;
      logging: boolean;
    };
  };

  const partialConfig: DeepPartial<Config> = {
    server: { ssl: { cert: "path" } }
  };

  const frozenConfig: DeepReadonly<Config> = {
    server: { port: 3000, host: "localhost", ssl: { cert: "c", key: "k" } },
    features: { auth: true, logging: false },
  };
  // frozenConfig.server.port = 4000; // should error
solution: |
  type DeepPartial<T> = {
    [K in keyof T]?: T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
  };

  type DeepReadonly<T> = {
    readonly [K in keyof T]: T[K] extends object
      ? DeepReadonly<T[K]>
      : T[K];
  };

  type Config = {
    server: {
      port: number;
      host: string;
      ssl: { cert: string; key: string };
    };
    features: { auth: boolean; logging: boolean };
  };

  const partialConfig: DeepPartial<Config> = {
    server: { ssl: { cert: "path" } }
  };

  const frozenConfig: DeepReadonly<Config> = {
    server: { port: 3000, host: "localhost", ssl: { cert: "c", key: "k" } },
    features: { auth: true, logging: false },
  };
---

# DeepPartial & DeepReadonly

The built-in `Partial` and `Readonly` only go **one level deep**. For nested objects, you need recursive types.

## The problem

```ts
type Config = { server: { port: number } };
type P = Partial<Config>;

const config: P = {};                   // OK
const config2: P = { server: {} };      // Error! server.port is still required
```

`Partial` only made `server` optional — not `server.port`.

## The solution: recursion

```ts
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object
    ? DeepPartial<T[K]>
    : T[K];
};
```

For each property:
1. If it's an object → recurse with `DeepPartial`
2. If it's a primitive → keep it as-is

## DeepReadonly

Same pattern:

```ts
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object
    ? DeepReadonly<T[K]>
    : T[K];
};
```

## Edge cases

These simple versions don't handle:
- Arrays — `T[K] extends any[] ? DeepReadonly<T[K]>`
- Functions — should not be recursed into
- `Date`, `Map`, etc. — should be left as-is

## The task

Implement `DeepPartial` and `DeepReadonly` using recursive conditional mapped types.
