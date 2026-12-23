[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/clock-skew.md) · **English** · [Русский](../../../ru/01-system-design/09-networking-and-protocols/clock-skew.md)

# Clock skew

> Computers' clocks differ, and this causes mistakes.

## In plain words

Two friends' watches differ by 5 minutes. If each answers "who came first?" by their own watch, the argument never ends.

## How it works

1. Every machine's clock drifts a little; NTP corrects it, but not perfectly.
2. The clock on a user's phone can be completely wrong.
3. When order matters, trust a number (`id`, `version`), not the clock.
4. Store time in UTC and convert it to the user's time on screen.

### Code example

```sql
-- one clock for everybody: the database writes the time, in UTC
create table messages (
  id         bigint generated always as identity primary key,  -- order comes from here
  body       text not null,
  created_at timestamptz not null default now()
);
```

## Real scenario

A discount runs "until 31 December 23:59" and the check is on the phone. Users set their clock back and get the discount in January. The check belongs on the server, in Baku time (`Asia/Baku`).

## When you need it

- **You need it:** several devices or servers write time
- **Not yet:** time is only shown, not used.

## What AI gets wrong here

- It orders events with `Date.now()`.
- It uses `timestamp` without a zone instead of `timestamptz`.
- It measures duration with the wall clock: if the clock moves back, the result is negative.

## Checklist

- [ ] The server or database writes the time
- [ ] All columns are `timestamptz`
- [ ] Token checks allow a small tolerance

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Clock skew" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find logic that compares times from different machines or from the user's device (ordering, expiry, discounts, tokens, locks) and columns without a time zone
2. PLAN (wait for my approval): propose server or database time in UTC, version numbers for order and a small tolerance for tokens
3. TEST: shift one machine's clock by five minutes in a test environment and check order, expiry and login

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Clock Synchronisation – Distributed Systems – Lec-49 – Bhanu Priya](https://www.youtube.com/watch?v=aiJTAqu4gxs) — Education 4u, 7:34 (EN)

**Related topics:** [Optimistic locking](../04-concurrency-and-memory/optimistic-locking.md) · [Distributed locks](../04-concurrency-and-memory/distributed-locks.md) · [JWT rotation](../08-security/jwt-rotation.md)

---

← [Network partitions](network-partitions.md) · [Networking and protocols](README.md) · [Latency](latency.md) →
