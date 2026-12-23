[Azərbaycanca](../../az/02-architecture/multi-tenancy.md) · **English** · [Русский](../../ru/02-architecture/multi-tenancy.md)

# Multi-tenancy

> One program serves many companies and never mixes their data.

## In plain words

An apartment building: a shared entrance, lift and water pipe, but every flat has its own key. You also need meters so one neighbour does not use all the water.

## How it works

1. **Shared tables + `tenant_id`:** cheap and right for most SaaS.
2. **A schema per customer:** the middle way.
3. **A database per customer:** the strongest separation, expensive and hard to update.
4. The rule must live in the database (RLS); do not rely on remembering it in each query.

### Code example

```sql
-- every row belongs to a company, and the database enforces it
create table invoices (
  id         uuid primary key default gen_random_uuid(),
  tenant_id  uuid not null references tenants(id),
  amount     bigint not null
);
create index on invoices (tenant_id, id);
alter table invoices enable row level security;
create policy "members only" on invoices for all to authenticated
using ( tenant_id in (select tenant_id from memberships where user_id = (select auth.uid())) );
```

## Real scenario

An AI assistant searches all customers' documents in one vector index, and the `tenant_id` filter was forgotten. Someone at company A sees a sentence from company B's contract. The filter must apply before the search, inside the database.

## When you need it

- **You need it:** a product sold to companies (B2B SaaS)
- **Not yet:** a simple app where each person has only their own data: `user_id` is enough.

## What AI gets wrong here

- It takes `tenant_id` from the request body instead of the session.
- It leaves the company out of the cache key.
- It ignores that one big customer can slow everyone down.

## Checklist

- [ ] Every table has `tenant_id` and RLS
- [ ] Cache, files and vector search are separated too
- [ ] There is a limit per company

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Multi-tenancy" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list tables, cache keys, storage paths, search indexes, logs and background jobs and mark every one with no tenant on it
2. PLAN (wait for my approval): propose the isolation model, database rules, per-tenant limits and how one tenant's data is exported and deleted
3. TEST: create two test companies and try to reach B's data as a user of A through every API, file link and AI answer

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Related topics:** [IAM](../01-system-design/08-security/iam.md) · [Sharding](../01-system-design/05-databases-and-data/sharding.md) · [Rate limiting](../01-system-design/01-traffic-and-scalability/rate-limiting.md) · [Caching](../01-system-design/01-traffic-and-scalability/caching.md)

---

← [Architecture decision records](architecture-decisions.md) · [Architecture and systems thinking](README.md) · [Architecture diagrams](architecture-diagrams.md) →
