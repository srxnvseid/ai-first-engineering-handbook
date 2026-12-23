[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/timeouts.md) · **English** · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/timeouts.md)

# Timeouts

> Deciding in advance how long you are willing to wait for an answer.

## In plain words

You wait for a friend in a café. If they do not come, you leave after 20 minutes. Without a limit you would spend the whole day there.

## How it works

1. Every network call, database query and AI call gets a maximum time.
2. When it runs out, the call is cancelled and the connection is freed.
3. Inner limits are shorter than outer ones: database 5 s < API 10 s < browser 15 s.
4. For long AI answers, limit the gap between two pieces of text rather than the total time.

### Code example

```ts
// Every outside call gets a deadline
const res = await fetch("https://api.example.com/rates", {
  signal: AbortSignal.timeout(3_000), // 3 seconds
});

// Postgres: stop a runaway query instead of blocking the pool
await sql`SET LOCAL statement_timeout = '5s'`;
```

## Real scenario

A site reads exchange rates from an outside API. The API hangs. The code has no timeout, so requests stay open for minutes and hold all 20 database connections. A 3-second limit plus showing yesterday's rate makes the problem invisible.

## When you need it

- **You need it:** on every outside call, no exceptions
- **Not yet:** for pure in-memory calculations.

## What AI gets wrong here

- It writes `fetch` and SDK calls with no time limit.
- It sets 30 seconds everywhere although the platform itself stops at 10.
- It assumes that a timeout means the action did not happen. A payment may have gone through.

## Checklist

- [ ] No outside call is without a limit
- [ ] Inner limits are shorter than outer ones
- [ ] After a timeout, the payment status is checked

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Timeouts" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every network call, database query and LLM call with no timeout, and note the platform's own limit
2. PLAN (wait for my approval): propose a timeout for each so inner limits are shorter than outer ones
3. TEST: point one call at a server that never answers and expect a clean error within the limit

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Top 5 Microservices Resilience Patterns](https://www.youtube.com/watch?v=RfPNuaj5Ax0) — ByteMonk, 6:48 (EN)

**Related topics:** [Retries](retries.md) · [Circuit breakers](circuit-breakers.md) · [Latency](../09-networking-and-protocols/latency.md) · [Connection pooling](../05-databases-and-data/connection-pooling.md)

---

← [Circuit breakers](circuit-breakers.md) · [Reliability and resilience](README.md) · [Retries](retries.md) →
