[Azərbaycanca](../../az/03-ai-systems/vector-search.md) · **English** · [Русский](../../ru/03-ai-systems/vector-search.md)

# Vector search

> Quickly finding the closest embeddings to a question among millions.

## In plain words

You look for "the nearest pharmacy" in a big city. You do not measure every pharmacy, you check your own district first. An HNSW index is such a map of districts.

## How it works

1. The question becomes a vector with the same model.
2. The index (HNSW) finds approximate nearest neighbours: fast, but it sometimes misses one.
3. **Hybrid search:** meaning and exact words together. In most projects this is the biggest gain.
4. Filters (company, language, date) must be inside the query.

### Code example

```sql
create extension if not exists vector;
create table chunks (
  id         bigint generated always as identity primary key,
  tenant_id  uuid not null,
  source_url text not null,
  body       text not null,
  embedding  vector(768) not null,
  search     tsvector generated always as (to_tsvector('simple', body)) stored
);
create index on chunks using hnsw (embedding vector_cosine_ops);
create index on chunks using gin (search);

-- meaning + exact words, merged by rank (reciprocal rank fusion)
with v as (select id, row_number() over (order by embedding <=> $1) r from chunks where tenant_id = $3 order by embedding <=> $1 limit 40),
     k as (select id, row_number() over (order by ts_rank(search, websearch_to_tsquery('simple', $2)) desc) r
           from chunks where tenant_id = $3 and search @@ websearch_to_tsquery('simple', $2) limit 40)
select c.id, c.body, c.source_url
from chunks c join (select id, sum(1.0 / (60 + r)) s from (select * from v union all select * from k) u group by id) f using (id)
order by f.s desc limit 8;
```

## Real scenario

A law firm searches contracts for "clause 14.2". Vector search alone returns similar but different clauses. With exact word search added, the right clause comes first. No extra database is needed: both are in Postgres.

## When you need it

- **You need it:** search by meaning in more than a thousand documents or products
- **Not yet:** 50 documents: put them all in the context.

## What AI gets wrong here

- It installs a separate vector database (Pinecone, Qdrant) at once, though Postgres is enough.
- It filters in code after the search: results come back empty, or someone else's data is read.
- It uses one distance function in the index and another in the query.

## Checklist

- [ ] Search is hybrid
- [ ] The company filter is inside the query
- [ ] Accuracy of the top 5 was measured

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Vector search" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check index type, distance function, filters, result count and whether exact words are searched too
2. PLAN (wait for my approval): propose hybrid search, filters inside the query, a reranking step only if measured, and the point where a separate vector database is worth it
3. TEST: measure recall in the top five and p95 time on 30 real questions before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What is a Vector Database? Powering Semantic Search & AI Applications](https://www.youtube.com/watch?v=gl1r1XV0SLw) — IBM Technology, 9:49 (EN)

**Related topics:** [Embeddings](embeddings.md) · [RAG](rag.md) · [Multi-tenancy](../02-architecture/multi-tenancy.md) · [Database indexing](../01-system-design/05-databases-and-data/database-indexing.md)

---

← [Embeddings](embeddings.md) · [AI systems](README.md) · [RAG](rag.md) →
