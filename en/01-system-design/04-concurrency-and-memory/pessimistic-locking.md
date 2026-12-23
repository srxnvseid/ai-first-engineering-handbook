[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/pessimistic-locking.md) · **English** · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/pessimistic-locking.md)

# Pessimistic locking

> Locking a row before changing it, so others wait.

## In plain words

Like a fitting room: you go in and lock the door, and others wait outside. It is simple and safe, but if you stay long a line forms.

## How it works

1. The transaction holds the row with `SELECT … FOR UPDATE`.
2. Others who want the same row wait.
3. `COMMIT` or `ROLLBACK` releases it.
4. `lock_timeout` prevents endless waiting, and `SKIP LOCKED` keeps workers out of each other's way.

### Code example

```sql
begin;
set local lock_timeout = '2s';
select * from seats where id = $1 for update;       -- others wait here
update seats set status = 'held', held_by = $2, held_until = now() + interval '10 minutes'
where id = $1 and status = 'free';
commit;

-- Many workers, one job table: skip rows somebody already took
select id from jobs where status = 'new'
order by id limit 10 for update skip locked;
```

## Real scenario

200 people click one concert seat at once. The optimistic way, 199 of them fill in the form and are refused at the end. With a lock the seat is held for one person for 10 minutes and the others choose another at once.

## When you need it

- **You need it:** collisions are frequent and mistakes are expensive
- **Not yet:** ordinary edit forms: use optimistic locking.

## What AI gets wrong here

- It holds the lock until the user has paid. A database connection is busy for minutes.
- It writes `FOR UPDATE` outside a transaction, so the lock opens at once.
- It locks the whole table.

## Checklist

- [ ] Locks last milliseconds
- [ ] There is a `lock_timeout`
- [ ] Long reservations use a `held_until` column, not a lock

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Pessimistic locking" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find FOR UPDATE and explicit locks, how long they are held and what waits behind them
2. PLAN (wait for my approval): choose which rows to lock, lock_timeout, transaction length and SKIP LOCKED for job tables
3. TEST: let 100 buyers request one seat and expect one winner, quick refusals and no pool exhaustion

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Django - select_for_update() function / Locking Database Rows](https://www.youtube.com/watch?v=xBl-qiAFrzg) — BugBytes, 23:36 (EN)

**Related topics:** [Optimistic locking](optimistic-locking.md) · [Deadlocks](deadlocks.md) · [Race conditions](race-conditions.md) · [Message queues](../03-messaging-and-async/message-queues.md)

---

← [Optimistic locking](optimistic-locking.md) · [Concurrency and memory](README.md) · [Distributed locks](distributed-locks.md) →
