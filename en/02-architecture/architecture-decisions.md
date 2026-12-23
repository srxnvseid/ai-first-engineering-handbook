[Azərbaycanca](../../az/02-architecture/architecture-decisions.md) · **English** · [Русский](../../ru/02-architecture/architecture-decisions.md)

# Architecture decision records

> Writing an important technical decision and its reason on one page.

## In plain words

An old house has a strange wall. You want to remove it, but nobody tells you it holds the roof. An ADR is a note on that wall: "The roof rests on this".

## How it works

1. One file per decision: `docs/decisions/007-files-in-r2.md`.
2. Four parts: context, decision, why not the others, consequences.
3. An old record is not deleted but marked "replaced".
4. An AI agent reads this folder and does not reopen the same debate every session.

### Code example

```markdown
# 007. Store files in Cloudflare R2
Date: 2026-12-23   Status: accepted   Replaces: 003

## Context
Users download 2 TB a month. Egress on the old storage costs more than the storage.
## Decision
Move user files to R2. The database keeps only the key and the owner.
## Why not the others
S3: egress price. Supabase Storage: egress limit on our plan.
## Consequences
Good: no egress fee. Bad: one more account and one more key to rotate.
Look again if: storage passes 5 TB or we need on-the-fly video.
```

## Real scenario

An AI agent suggests adding Redis for the third time. The team has discussed and refused it twice but wrote it nowhere. A one-page ADR and a link in `AGENTS.md` stop the suggestion.

## When you need it

- **You need it:** for choices that are hard to undo (database, payments, login)
- **Not yet:** a button colour or a small library.

## What AI gets wrong here

- It turns a record into a 6-page essay.
- It invents reasons it does not know: tell it to write "unknown".
- It lists only benefits and no drawbacks.

## Checklist

- [ ] The last 5 big decisions are recorded
- [ ] Records live in the same repo as the code
- [ ] `AGENTS.md` links to them

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Architecture decision records" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find big decisions visible in the code (database, hosting, auth, payments, queues) that have no written reason
2. PLAN (wait for my approval): write a one-page record for the five most important ones from what the code and history show, and mark guesses as guesses
3. TEST: give the records to a fresh AI session, ask why each choice was made and check that it answers correctly

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Architecture Decision Records (ADR) as a LOG that answers "WHY?"](https://www.youtube.com/watch?v=6H6zfCNeqek) — CodeOpinion, 10:18 (EN)

**Related topics:** [Choosing a stack](choose-a-stack.md) · [Requirements first](requirements-first.md)

---

← [Monolith and microservices](monolith-and-microservices.md) · [Architecture and systems thinking](README.md) · [Multi-tenancy](multi-tenancy.md) →
