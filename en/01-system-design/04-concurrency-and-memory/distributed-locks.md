[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/distributed-locks.md) · **English** · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/distributed-locks.md)

# Distributed locks

> A shared lock that lets only one of several servers do a certain job.

## In plain words

The meeting room has one key, kept at reception. Whoever took the key has the room. The key stops working after 30 minutes, so someone who forgot it at home does not lock everyone out.

## How it works

1. A server takes the lock in a shared place (Redis, Postgres) with "create if it does not exist".
2. The lock has a time limit: if the server dies, it opens by itself.
3. On release it deletes only the lock with its own token.
4. If long freezes are possible, each lock gets a growing number and writes with an old number are refused.

### Code example

```ts
const token = crypto.randomUUID();
// take the lock only if it is free; it opens by itself after 30 s
const ok = await redis.set("lock:invoice-run", token, { nx: true, ex: 30 });
if (!ok) return;                         // another server is already working
try {
  await createInvoices();                // still protected by unique (customer, month)
} finally {
  // delete only our own lock, never somebody else's
  await redis.eval(
    `if redis.call("get",KEYS[1])==ARGV[1] then return redis.call("del",KEYS[1]) end`,
    ["lock:invoice-run"], [token],
  );
}
```

## Real scenario

Three servers create invoices on the 1st of each month. Without a lock a customer gets 3 invoices; with it, 1. And `unique (customer_id, month)` in the database stops a second invoice even if the lock ever fails.

## When you need it

- **You need it:** only one worker may touch a shared resource
- **Not yet:** a unique constraint gives the same result: it is simpler and stronger.

## What AI gets wrong here

- It sets no time limit, and the job stops forever when a server dies.
- On release it deletes someone else's lock.
- It treats the lock as the only protection, with no constraint in the database.

## Checklist

- [ ] The lock has a time limit and an owner
- [ ] The database has a last line of defence
- [ ] If the lock is lost, the job stops safely

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Distributed locks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find work that must run on one server only and every lock with no expiry, no owner token or unsafe release
2. PLAN (wait for my approval): decide whether a unique constraint is enough, or choose lock time, renewal and fencing
3. TEST: pause the holder longer than the lock time and check that its late write is refused

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [21: Distributed Locking – Systems Design Interview Questions With Ex-Google SWE](https://www.youtube.com/watch?v=Lp8oITg0MiI) — Jordan has no life, 28:13 (EN)

**Related topics:** [Leader election](leader-election.md) · [Cron jobs](../03-messaging-and-async/cron-jobs.md) · [Idempotency](../02-reliability-and-resilience/idempotency.md) · [Clock skew](../09-networking-and-protocols/clock-skew.md)

---

← [Pessimistic locking](pessimistic-locking.md) · [Concurrency and memory](README.md) · [Leader election](leader-election.md) →
