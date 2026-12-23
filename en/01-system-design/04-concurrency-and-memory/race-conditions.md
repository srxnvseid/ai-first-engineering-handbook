[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/race-conditions.md) · **English** · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/race-conditions.md)

# Race conditions

> The result depends on which of two jobs finishes first.

## In plain words

Two people at home look in the fridge: no milk. Both go to the shop and now there are two cartons. The problem is the time between looking and buying.

## How it works

1. The code reads a value: "stock is 1".
2. At the same moment another request also reads "1".
3. Both decide "fine" and write.
4. The fix: check and change in one step in the database, or let the database enforce a constraint.

### Code example

```sql
-- Wrong: SELECT stock ... then UPDATE in app code (two buyers both read "1")

-- Right: check and change in one step
update products
set stock = stock - 1
where id = $1 and stock > 0
returning stock;          -- no row returned = sold out

-- And a safety net the database never forgets
alter table products add constraint stock_not_negative check (stock >= 0);
```

## Real scenario

A user has 1 AI credit left and quickly taps the button 10 times. Because the code reads the balance first, 10 images are made and the balance is −9. A one-line conditional `UPDATE` lets only the first request through.

## When you need it

- **You need it:** for stock, balances, credits, bookings, coupons and usernames
- **Not yet:** only one process ever changes the value.

## What AI gets wrong here

- It writes `if (user.credits > 0)` and lowers the value separately. A single test looks green.
- It thinks JavaScript is single-threaded, so there are no races. At every `await`, another request can run.
- It only disables the button, while a script calls the API directly.

## Checklist

- [ ] Money and counts use a conditional `UPDATE`
- [ ] The database has `CHECK` or `UNIQUE`
- [ ] There is a parallel test

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Race conditions" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find read-then-write code on stock, balance, credits, bookings, coupons and unique names
2. PLAN (wait for my approval): choose an atomic update, a constraint or a lock for each
3. TEST: fire 50 parallel requests at an item with stock 1 and expect exactly one success and stock 0

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [This is why understanding database concurrency control is important](https://www.youtube.com/watch?v=wEsPL50Uiyo) — Web Dev Cody, 9:05 (EN)

**Related topics:** [Optimistic locking](optimistic-locking.md) · [Pessimistic locking](pessimistic-locking.md) · [Idempotency](../02-reliability-and-resilience/idempotency.md) · [Distributed locks](distributed-locks.md)

---

[Concurrency and memory](README.md) · [Deadlocks](deadlocks.md) →
