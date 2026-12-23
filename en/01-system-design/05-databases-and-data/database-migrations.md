[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/database-migrations.md) · **English** · [Русский](../../../ru/01-system-design/05-databases-and-data/database-migrations.md)

# Database migrations

> Changing the database structure safely with versioned files.

## In plain words

You replace shelves in a shop that is open. You do not close it: you put the new shelf next to the old one, move the goods and then take the old one away.

## How it works

1. Every change is a numbered SQL file in the repo, not a click in a dashboard.
2. **Expand:** add the new column.
3. **Migrate:** let the code write to both and fill old rows in batches.
4. **Contract:** remove the old one when nobody uses it.
5. `lock_timeout` stops a long wait from freezing the site.

### Code example

```sql
-- Step 1 (deploy now): add, never rename or drop
set lock_timeout = '3s';                       -- give up instead of blocking everybody
alter table users add column full_name text;   -- nullable, instant

-- Step 2: fill old rows in small batches, repeat until 0 rows
update users set full_name = first_name || ' ' || last_name
where id in (select id from users where full_name is null limit 1000);

-- Step 3 (after all code uses full_name): remove the old columns in a later release
```

## Real scenario

AI renames `name` to `full_name` and changes the code. The migration takes 1 second, but rolling out the new code takes 3 minutes. For those 3 minutes the old code looks for a missing column and every page fails.

## When you need it

- **You need it:** in every database with live users
- **Not yet:** in a local prototype: just recreate it.

## What AI gets wrong here

- It renames or drops a column in one step.
- It fills a large table with a single `UPDATE`.
- It changes the database in the dashboard and leaves no file in the repo.

## Checklist

- [ ] Old and new code both work with the same database
- [ ] There is a rollback file
- [ ] A backup was taken before the migration

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Database migrations" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read pending migrations and mark locks, table rewrites, renames, drops and code that still uses the old shape
2. PLAN (wait for my approval): split each risky one into expand, migrate and contract steps with a rollback
3. TEST: run them on a production-sized copy while reads and writes continue, and record the longest lock

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [How do software projects achieve zero downtime database migrations?](https://www.youtube.com/watch?v=cw5K2O4AHJc) — Web Dev Cody, 7:06 (EN)

**Related topics:** [Schema versioning](schema-versioning.md) · [Backups](../02-reliability-and-resilience/backups.md) · [Rollbacks](../06-deployment-and-cicd/rollbacks.md) · [CI/CD](../06-deployment-and-cicd/ci-cd.md)

---

← [Eventual consistency](eventual-consistency.md) · [Databases and data](README.md) · [Schema versioning](schema-versioning.md) →
