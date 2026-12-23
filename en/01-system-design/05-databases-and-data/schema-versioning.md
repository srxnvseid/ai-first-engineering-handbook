[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/schema-versioning.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/schema-versioning.md)

# Schema versioning

> Numbering the shape of your data so old and new versions can live together.

## In plain words

A new version of a form is printed, but people still have the old one. If "form 2" is written in the corner, the clerk knows how to read it.

## How it works

1. Every message, stored JSON or event has a `version` field.
2. Safe change: add a new optional field.
3. Dangerous change: rename, change type or meaning. That needs a new version.
4. A reader quietly ignores fields it does not know.

### Code example

```json
{
  "type": "order.created",
  "version": 2,
  "data": { "order_id": "ord_81", "total": { "amount": 4900, "currency": "AZN" } }
}
```

## Real scenario

The field `total: 49` becomes `total: {amount, currency}`. The queue still holds 3,000 old messages and the new worker crashes on them. With a `version` field, a two-line conversion would have been enough.

## When you need it

- **You need it:** data lives in a queue, as JSON in the database or with another team
- **Not yet:** an object used inside one file.

## What AI gets wrong here

- It renames a field and forgets records already saved.
- It trusts a TypeScript type, which checks nothing at run time (you need a check such as Zod).
- It does not say when the old version ends.

## Checklist

- [ ] Shared data has a version
- [ ] Input is checked against a schema
- [ ] The old version has an end date

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Schema versioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every shared data shape (events, queue messages, saved JSON, API answers, AI output) and who reads it
2. PLAN (wait for my approval): choose a version field, allowed changes, a schema check and an end date for old versions
3. TEST: feed old and new samples to both the old and the new reader and expect no crash

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Every engineer should know this.. (Expand-Contract Pattern)](https://www.youtube.com/watch?v=ONSCQWLD9d0) — Software Developer Diaries, 6:36 (EN)

**Related topics:** [Database migrations](database-migrations.md) · [API versioning](../09-networking-and-protocols/api-versioning.md) · [Event-driven architecture](../03-messaging-and-async/event-driven-architecture.md)

---

← [Database migrations](database-migrations.md) · [Databases and data](README.md)
