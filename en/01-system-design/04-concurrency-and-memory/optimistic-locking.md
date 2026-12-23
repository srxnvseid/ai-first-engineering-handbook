[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/optimistic-locking.md) · **English** · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/optimistic-locking.md)

# Optimistic locking

> Change without a lock, but when saving, check whether someone changed it meanwhile.

## In plain words

Two people print a document and edit it. The first returns it as "version 8". When the second brings version 7, the clerk says: "It changed after you took it, look at the new one."

## How it works

1. The row has a `version` column.
2. The form reads the version when it opens.
3. Saving has a condition: if the version is still 7, write and make it 8.
4. If no row changed, return `409 Conflict` and let the user decide.

### Code example

```sql
-- the form was opened when version was 7
update articles
set title = $1, body = $2, version = version + 1
where id = $3 and version = 7
returning version;
-- no row returned: someone saved first, show both versions to the user
```

## Real scenario

Two admins open the same product. One edits photos for 20 minutes while the other changes the price and saves. When the first saves, the old price comes back. A version check notices and asks "the price changed, keep it?"

## When you need it

- **You need it:** two people rarely change the same row at once
- **Not yet:** collisions are common, as with concert tickets: use a pessimistic lock.

## What AI gets wrong here

- It does not say that the last save wins.
- It checks the version in app code, not in the `UPDATE` condition.
- It loses the user's text on a conflict.

## Checklist

- [ ] The check is in the `WHERE` clause
- [ ] The API returns `409`
- [ ] The user's text is never lost

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Optimistic locking" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find edit forms and APIs where the last save silently overwrites earlier work
2. PLAN (wait for my approval): add a version or updated_at check, a 409 response and a clear screen for the conflict
3. TEST: open one record in two tabs, save both and expect the second to be refused without losing text

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Optimistic Locking - What, When, Why, and How?](https://www.youtube.com/watch?v=eMotoFvgdUo) — Arpit Bhayani, 16:34 (EN)

**Related topics:** [Pessimistic locking](pessimistic-locking.md) · [Race conditions](race-conditions.md) · [Eventual consistency](../05-databases-and-data/eventual-consistency.md)

---

← [Garbage collection](garbage-collection.md) · [Concurrency and memory](README.md) · [Pessimistic locking](pessimistic-locking.md) →
