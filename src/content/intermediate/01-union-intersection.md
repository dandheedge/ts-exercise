---
title: "Union & Intersection Types"
track: intermediate
order: 1
tags: [unions, intersections]
starter: |
  // Build a flexible response type using unions and intersections

  type Success = {
    status: "success";
    data: string;
  };

  type Error = {
    status: "error";
    message: string;
  };

  // 1. Create a Response type that is either Success or Error
  // 2. Create a Timestamped type that adds `timestamp: number` to anything
  // 3. Create a TimestampedResponse that combines both

  // Test it:
  const response: TimestampedResponse = {
    status: "success",
    data: "It worked!",
    timestamp: Date.now(),
  };
solution: |
  type Success = {
    status: "success";
    data: string;
  };

  type Error = {
    status: "error";
    message: string;
  };

  type Response = Success | Error;

  type Timestamped<T> = T & { timestamp: number };

  type TimestampedResponse = Timestamped<Response>;

  const response: TimestampedResponse = {
    status: "success",
    data: "It worked!",
    timestamp: Date.now(),
  };
---

# Union & Intersection Types

Union and intersection types are the **composition primitives** of TypeScript's type system.

## Union types (`|`)

A union means "this **or** that":

```ts
type Status = "loading" | "success" | "error";
type ID = string | number;
```

The variable can hold any member of the union.

## Intersection types (`&`)

An intersection means "this **and** that" — it combines multiple types:

```ts
type Timestamped = { timestamp: number };
type User = { name: string } & Timestamped;

const user: User = { name: "Alice", timestamp: 1234567890 };
```

## Discriminated unions

When each member of a union has a unique literal field (the "discriminant"), TypeScript can narrow the type:

```ts
type Success = { status: "success"; data: string };
type Error = { status: "error"; message: string };
type Response = Success | Error;

function handle(res: Response) {
  if (res.status === "success") {
    console.log(res.data);    // TypeScript knows this is Success
  } else {
    console.log(res.message); // TypeScript knows this is Error
  }
}
```

## The task

Create a `Response` union, a generic `Timestamped<T>` intersection wrapper, and combine them into `TimestampedResponse`.
