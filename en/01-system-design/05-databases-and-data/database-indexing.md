[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/database-indexing.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/database-indexing.md)

# Database indexing

> A list that helps the database find a row without reading the whole table.

## In plain words

You look for "idempotency" in a 600-page book. Either you turn every page, or you check the index at the back and open page 214.

## How it works

1. An index keeps a column's values sorted (B-tree) and points to the row.
2. In a multi-column index order matters: first columns compared with `=`, then the sort column.
3. Every index slows writes a little and takes space.
4. There are GIN indexes for text search and HNSW for similarity (embeddings).

### Code example

```sql
-- query: newest active listings in one city
select id, title, price from listings
where city_id = 12 and status = 'active'
order by created_at desc limit 20;

-- equality columns first, then the sort column; built without blocking writes
create index concurrently listings_city_active_new
on listings (city_id, created_at desc) where status = 'active';

explain (analyze, buffers) select ...;   -- look for "Index Scan", not "Seq Scan"
```

## Real scenario

A listings site has 2 million rows and filtering by city takes 1.8 seconds because the database reads them all. After one index: 4 ms. No bigger server needed.

## When you need it

- **You need it:** for `WHERE`, `JOIN` and `ORDER BY` columns and foreign keys
- **Not yet:** the table has a few hundred rows.

## What AI gets wrong here

- It adds a separate index per column instead of one combined index.
- It leaves out `CONCURRENTLY` on a live table and blocks writes.
- It searches by `lower(email)` while the index is on `email`, so it is not used.

## Checklist

- [ ] `EXPLAIN` shows an index on slow queries
- [ ] Every foreign key has an index
- [ ] Unused indexes are removed

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Database indexing" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the 10 slowest and most frequent queries, foreign keys with no index, and indexes never used
2. PLAN (wait for my approval): propose the smallest set of indexes with column order and the queries each one serves
3. TEST: compare EXPLAIN ANALYZE and write speed before and after on realistic data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [what is a database index?](https://www.youtube.com/watch?v=Jemuod4wKWo) — Hussein Nasser, 5:13 (EN)

**Related topics:** [Query optimization](query-optimization.md) · [Partitioning](partitioning.md) · [Database migrations](database-migrations.md)

---

[Databases and data](README.md) · [Query optimization](query-optimization.md) →
