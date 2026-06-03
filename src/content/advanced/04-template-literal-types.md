---
title: "Template Literal Types"
track: advanced
order: 4
tags: [template literals, string manipulation]
starter: |
  // Build type-safe string patterns using template literal types

  // 1. Create a type for CSS property names: "margin-top", "padding-left", etc.
  type Direction = "top" | "right" | "bottom" | "left";
  type CSSProperty = ; // combine "margin-" or "padding-" with Direction

  // 2. Create an event handler name type: onClick, onFocus, etc.
  type EventName = "click" | "focus" | "blur" | "change";
  type EventHandler = ; // "on" + Capitalized<EventName>

  // 3. Create a type-safe route builder
  type Route = `/users/${string}` | `/posts/${number}` | "/home";

  // Test:
  const prop: CSSProperty = "margin-top";
  const handler: EventHandler = "onClick";
  const route: Route = "/users/123";
solution: |
  type Direction = "top" | "right" | "bottom" | "left";
  type CSSProperty = `margin-${Direction}` | `padding-${Direction}`;

  type EventName = "click" | "focus" | "blur" | "change";
  type EventHandler = `on${Capitalize<EventName>}`;

  type Route = `/users/${string}` | `/posts/${number}` | "/home";

  const prop: CSSProperty = "margin-top";
  const handler: EventHandler = "onClick";
  const route: Route = "/users/123";
---

# Template Literal Types

Template literal types let you **manipulate and construct string types** using the same syntax as template literals.

## Basic syntax

```ts
type EventName = "click" | "focus";
type Handler = `on${Capitalize<EventName>}`;
// "onClick" | "onFocus"
```

## String manipulation built-ins

TypeScript includes intrinsic string types:

| Type | Effect |
|------|--------|
| `Uppercase<S>` | `"hello"` → `"HELLO"` |
| `Lowercase<S>` | `"HELLO"` → `"hello"` |
| `Capitalize<S>` | `"hello"` → `"Hello"` |
| `Uncapitalize<S>` | `"Hello"` → `"hello"` |

## Pattern matching with `infer`

```ts
type ParseRoute<R extends string> =
  R extends `/users/${infer ID}` ? { type: "user"; id: ID } :
  R extends "/home" ? { type: "home" } :
  never;
```

## Combining with mapped types

```ts
type Watchers<T> = {
  [K in keyof T as `on${Capitalize<string & K>}Change`]: (value: T[K]) => void;
};
```

## The task

Create `CSSProperty` (margin/prefix + direction), `EventHandler` (on + capitalized event), and a `Route` type with parameterized paths.
