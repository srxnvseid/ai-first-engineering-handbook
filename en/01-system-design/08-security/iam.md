[Azərbaycanca](../../../az/01-system-design/08-security/iam.md) · **English** · [Русский](../../../ru/01-system-design/08-security/iam.md)

# IAM

> Deciding what each person, service or agent may do.

## In plain words

In a hotel your card opens only your room. The cleaner's opens one floor, the manager's all of them. When a card is lost, only that card is cancelled.

## How it works

1. **Authentication:** who are you? **Authorisation:** what may you do?
2. Each role gets only the rights its job needs.
3. The check is on the server or in the database (RLS), not only on screen.
4. Agents and CI have separate, short-lived accounts.

### Code example

```sql
-- Supabase / Postgres: the database itself checks who may see a row
alter table orders enable row level security;

create policy "read own orders" on orders for select
to authenticated using ( user_id = (select auth.uid()) );

create policy "create own orders" on orders for insert
to authenticated with check ( user_id = (select auth.uid()) );
```

## Real scenario

The order page opens `/api/orders/1041`. A user types 1042 and sees someone else's address and phone. Login was checked, ownership was not. This is one of the most common holes (IDOR).

## When you need it

- **You need it:** there is more than one user or role
- **Not yet:** a static site with no login.

## What AI gets wrong here

- It hides the button but leaves the API open.
- It turns RLS off because it "caused problems", or writes `using (true)`.
- It gives an agent an admin key.

## Checklist

- [ ] Every API checks ownership
- [ ] RLS is on for all tables
- [ ] A leaver's access is closed the same day

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "IAM" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list roles, service accounts, database rules, dashboard members and AI agent permissions, and mark anything wider than its job
2. PLAN (wait for my approval): propose the smallest rights per role and server-side checks for each action
3. TEST: with two ordinary test users try to read and change each other's records through the API and expect refusal

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Identity & Access Management (IAM)](https://www.youtube.com/watch?v=aNj36g7fSsU) — IBM Technology, 3:37 (EN)

**Related topics:** [OAuth](oauth.md) · [Secrets management](secrets-management.md) · [SQL injection](sql-injection.md) · [AI agents](../../03-ai-systems/agents.md)

---

← [Secrets management](secrets-management.md) · [Security](README.md) · [OAuth](oauth.md) →
