[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/partitioning.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/partitioning.md)

# Partitioning

> Splitting one big table into smaller parts inside the same database.

## In plain words

Archive papers are kept in monthly folders. If you need March, you open only the March folder. To throw away an old year you take the whole folder.

## How it works

1. The table is split by date or category.
2. To the app it is still one table.
3. If the query has a date, the database reads only the matching part.
4. An old part is removed at once with `DROP`, not over hours like `DELETE`.

### Code example

```sql
create table events (
  id bigint generated always as identity,
  created_at timestamptz not null,
  payload jsonb
) partition by range (created_at);

create table events_2026_12 partition of events
  for values from ('2026-12-01') to ('2027-01-01');

-- removing a whole month takes milliseconds, not hours
alter table events detach partition events_2025_12 concurrently;
drop table events_2025_12;
```

## Real scenario

AI chat logs grow by 30 million rows a month. A nightly `DELETE` of rows older than 90 days runs for 3 hours and slows the database. With monthly partitions, removal takes a second.

## When you need it

- **You need it:** log, event and history tables grow very large
- **Not yet:** the table has a few million rows: an index is enough.

## What AI gets wrong here

- It forgets to create next month's part automatically, and writes fail on the 1st.
- It queries without the partition column, so the database reads every part.
- It confuses partitioning with sharding.

## Checklist

- [ ] New parts are created automatically
- [ ] Main queries include the partition column
- [ ] How long old data is kept is written down

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Partitioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find tables over about 50 million rows, or with time-based deletes, and check whether queries filter by date
2. PLAN (wait for my approval): choose the partition column, interval, automatic creation of new partitions and retention
3. TEST: confirm with EXPLAIN that a one-week query reads only the needed partitions

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Partitioning your Postgres tables for 20x better performance – POSETTE 2024](https://www.youtube.com/watch?v=TlCjfi0GHW8) — Microsoft Developer, 26:05 (EN)

**Related topics:** [Sharding](sharding.md) · [Database indexing](database-indexing.md) · [Cost optimization](../10-cost-and-serverless/cost-optimization.md)

---

← [Sharding](sharding.md) · [Databases and data](README.md) · [Replication](replication.md) →
