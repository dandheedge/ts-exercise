---
title: "Discriminated Unions & Exhaustiveness"
track: advanced
order: 5
tags: [discriminated unions, exhaustiveness]
starter: |
  // Model a payment system with discriminated unions

  type PaymentMethod =
    | { kind: "credit_card"; cardNumber: string; cvv: string }
    | { kind: "paypal"; email: string }
    | { kind: "bank_transfer"; iban: string; bic: string };

  function processPayment(method: PaymentMethod): string {
    // Handle each case. Use exhaustiveness checking.
    return "";
  }

  // Now add a new payment method: "crypto" with walletAddress
  // Does TypeScript warn you about missing cases?
solution: |
  type PaymentMethod =
    | { kind: "credit_card"; cardNumber: string; cvv: string }
    | { kind: "paypal"; email: string }
    | { kind: "bank_transfer"; iban: string; bic: string }
    | { kind: "crypto"; walletAddress: string };

  function processPayment(method: PaymentMethod): string {
    switch (method.kind) {
      case "credit_card":
        return `Charging card ending in ${method.cardNumber.slice(-4)}`;
      case "paypal":
        return `Sending to ${method.email}`;
      case "bank_transfer":
        return `Transfer to IBAN ${method.iban}`;
      case "crypto":
        return `Sending to wallet ${method.walletAddress}`;
      default:
        const _exhaustive: never = method;
        throw new Error(`Unknown: ${_exhaustive}`);
    }
  }
---

# Discriminated Unions & Exhaustiveness

Discriminated unions are TypeScript's most powerful pattern for modeling **state machines, results, and variants**.

## The pattern

Each variant has a **discriminant field** (usually `type`, `kind`, or `status`) with a unique literal value:

```ts
type Result<T> =
  | { status: "success"; data: T }
  | { status: "error"; error: string }
  | { status: "loading" };
```

## Exhaustiveness checking

Use `never` to ensure all cases are handled:

```ts
function handle(result: Result<string>): string {
  switch (result.status) {
    case "success": return result.data;
    case "error": return result.error;
    case "loading": return "Loading...";
    default:
      const _exhaustive: never = result;
      return _exhaustive;
  }
}
```

If you add a new variant (e.g. `{ status: "idle" }`), the `default` branch will fail to compile because `result` is no longer `never`.

## Why this matters

- **Compiler-enforced completeness** — you can't forget a case
- **Safe refactoring** — adding variants triggers errors everywhere they're used
- **Self-documenting** — the discriminant tells you exactly what you're dealing with

## The task

Implement `processPayment` for all payment methods. Add a `"crypto"` variant and see how exhaustiveness checking forces you to handle it.
