[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/README.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/README.md)

# Databases and data

> Read data fast, never lose it, and change tables without stopping the site.

You can rewrite code but not lost data. In most apps the first serious slowdown also comes from the database.

Go in order: indexes and queries first, then connections, and replicas or splitting only when needed. One well-kept Postgres is enough for most projects for years.

```mermaid
flowchart LR
A[App] --> P[Connection pool]
P -->|write| M[(Primary)]
P -->|read| R[(Replica)]
M -->|WAL| R
```

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [Database indexing](database-indexing.md) | A list that helps the database find a row without reading the whole table. |
| 2 | [Query optimization](query-optimization.md) | Getting the same result while making the database do less work. |
| 3 | [Connection pooling](connection-pooling.md) | Keeping database connections ready and reusing them instead of opening a new one each time. |
| 4 | [Read replicas](read-replicas.md) | Sending read queries to copies of the main database. |
| 5 | [Sharding](sharding.md) | Splitting data across several separate databases. |
| 6 | [Partitioning](partitioning.md) | Splitting one big table into smaller parts inside the same database. |
| 7 | [Replication](replication.md) | Keeping a constantly updated copy of the database on several servers. |
| 8 | [CAP theorem](cap-theorem.md) | When servers lose contact, you must choose between correct data and always answering. |
| 9 | [Eventual consistency](eventual-consistency.md) | Copies become the same not at once, but a little later. |
| 10 | [Database migrations](database-migrations.md) | Changing the database structure safely with versioned files. |
| 11 | [Schema versioning](schema-versioning.md) | Numbering the shape of your data so old and new versions can live together. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### The migration that stopped the site

An index is created the ordinary way on a table with 40 million rows, writes are blocked and payments fail for 14 minutes. **Fix:** `CREATE INDEX CONCURRENTLY` and a `lock_timeout`.

### Page 50,000

A bot walks the pages with `OFFSET 500000`, and each time the database reads and throws away half a million rows. **Fix:** paging by the last seen ID.

### The customer that would not delete

Deleting one customer takes 90 seconds because a foreign key has no index. **Fix:** index every foreign key.

---

[Home](../../../README.en.md)
