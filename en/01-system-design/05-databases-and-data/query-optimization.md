[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/query-optimization.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/query-optimization.md)

# Query optimization

> Getting the same result while making the database do less work.

## In plain words

You need 50 items from a shop. You can make 50 trips or go once with a list. In programming the first way is called "N+1".

## How it works

1. `pg_stat_statements` shows which queries take the most time.
2. `EXPLAIN (ANALYZE, BUFFERS)` shows what the database does.
3. Typical fixes: combine with `JOIN` or `IN`, take only the columns you need, add `LIMIT`.
4. For deep paging use the last ID instead of `OFFSET`.

### Code example

```sql
-- N+1: one query for 50 orders, then 50 more for their customers
-- One query instead:
select o.id, o.total, c.name
from orders o join customers c on c.id = o.customer_id
where o.id < $1                 -- last id from the previous page, not OFFSET
order by o.id desc
limit 50;

-- which queries cost the most in total?
select calls, round(mean_exec_time) as ms, query
from pg_stat_statements order by total_exec_time desc limit 10;
```

## Real scenario

An admin panel opens its order list in 6 seconds. The log shows 201 queries for one page: 1 list + 200 customers. One `JOIN` makes it 1 query and 40 ms.

## When you need it

- **You need it:** a page is slow and most server time goes to the database
- **Not yet:** the problem is 5 MB of JavaScript in the browser.

## What AI gets wrong here

- It writes ORM queries inside a loop.
- It uses `SELECT *` and drags along large JSON columns.
- It measures on a test database of 100 rows and calls it fast.

## Checklist

- [ ] You know how many queries a page makes
- [ ] Every list has a `LIMIT`
- [ ] Tests used realistic data sizes

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Query optimization" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the top queries by total time and look for N+1, SELECT *, OFFSET paging, missing LIMIT and functions on indexed columns
2. PLAN (wait for my approval): rewrite the worst three and explain each change with its query plan
3. TEST: compare results row by row and time before and after on production-sized data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Postgres Explain Explained - How Databases Prepare Optimal Query Plans to Execute SQL](https://www.youtube.com/watch?v=P7EUFtjeAmI) — Hussein Nasser, 10:17 (EN)

**Related topics:** [Database indexing](database-indexing.md) · [Caching](../01-traffic-and-scalability/caching.md) · [p99 latency](../09-networking-and-protocols/p99-latency.md)

---

← [Database indexing](database-indexing.md) · [Databases and data](README.md) · [Connection pooling](connection-pooling.md) →
