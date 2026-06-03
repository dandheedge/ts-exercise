---
title: "Builder Pattern with Generics"
track: patterns
order: 4
tags: [builder, generics, patterns]
starter: |
  // Build a type-safe query builder

  class QueryBuilder<T> {
    private _table: string = "";
    private _where: string[] = [];
    private _limit: number | null = null;
    private _select: (keyof T)[] = [];

    table(name: string): this {
      this._table = name;
      return this;
    }

    select(...fields: (keyof T)[]): this {
      this._select = fields;
      return this;
    }

    where(condition: string): this {
      this._where.push(condition);
      return this;
    }

    limit(n: number): this {
      this._limit = n;
      return this;
    }

    build(): string {
      const select = this._select.length > 0
        ? this._select.join(", ")
        : "*";
      let query = `SELECT ${select} FROM ${this._table}`;
      if (this._where.length > 0) {
        query += ` WHERE ${this._where.join(" AND ")}`;
      }
      if (this._limit !== null) {
        query += ` LIMIT ${this._limit}`;
      }
      return query;
    }
  }

  // Use it with a typed entity:
  type User = { id: number; name: string; email: string; age: number };

  // Fix: select should only allow valid User keys
  const query = new QueryBuilder<User>()
    .table("users")
    .select("id", "name")
    .where("age > 18")
    .limit(10)
    .build();

  console.log(query);
solution: |
  type User = { id: number; name: string; email: string; age: number };

  const query = new QueryBuilder<User>()
    .table("users")
    .select("id", "name")
    .where("age > 18")
    .limit(10)
    .build();

  console.log(query); // SELECT id, name FROM users WHERE age > 18 LIMIT 10

  // The generic already enforces type-safe select fields!
  // Try: .select("invalid") — TypeScript will error
---

# Builder Pattern with Generics

The builder pattern creates fluent APIs where each method returns `this` for chaining. Generics make it **type-safe**.

## The pattern

```ts
class QueryBuilder<T> {
  select(...fields: (keyof T)[]): this { ... }
  where(condition: string): this { ... }
  build(): string { ... }
}
```

Each method:
1. Modifies internal state
2. Returns `this` for chaining
3. Is type-safe through the generic `T`

## Why generics matter here

Without `<T>`, `select` would accept `any` string. With it, only valid keys of the entity type are allowed:

```ts
type User = { id: number; name: string; email: string };

new QueryBuilder<User>()
  .select("id", "name")     // OK
  .select("invalid");        // Error!
```

## Method chaining

The `this` return type enables fluent APIs:

```ts
const query = builder
  .table("users")
  .select("id", "name")
  .where("age > 18")
  .limit(10)
  .build();
```

## Advanced: type-state pattern

You can use generics to track state transitions:

```ts
class Builder<THasTable extends boolean = false> {
  table(name: string): Builder<true> { ... }
  build(): THasTable extends true ? string : never { ... }
}
```

## The task

The `QueryBuilder` class is already implemented. Use it with the `User` type and verify that only valid keys are accepted by `select`.
