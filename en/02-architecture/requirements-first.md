[Azərbaycanca](../../az/02-architecture/requirements-first.md) · **English** · [Русский](../../ru/02-architecture/requirements-first.md)

# Requirements first

> Writing on one page what is built, for whom and within what limits, before any code.

## In plain words

You tell a builder "build me a house". They build a beautiful two-storey one. But it was for your mother, who cannot climb stairs. AI is such a builder: very fast, and it invents what it did not ask.

## How it works

1. **What it must do** (functional): book, cancel.
2. **What must never happen:** double booking, leaked numbers. This helps AI the most.
3. **Numbers:** users, peak, speed, budget.
4. **Later:** a list of what is not built now.
5. **Done when:** one sentence you can check by hand.

### Code example

```text
PRODUCT   Booking for beauty salons in Baku
USERS     40 salons, about 6,000 clients, peak Friday 18:00
MUST      book, cancel, SMS reminder, salon calendar
MUST NOT  double booking, client phone visible to other clients
NUMBERS   300 bookings a day, answer under 1 s, 99.5% uptime, budget $50 a month
LATER     online payment, reviews, loyalty points
DONE WHEN a salon owner books, moves and cancels a visit without help
```

## Real scenario

You write "build a booking system". AI adds payments, bonuses and 5 roles, but two clients can take the same hour. With the 7-line note above, the first version is small and the key rule ("no double booking") is protected in the database from day one.

## When you need it

- **You need it:** a new project or a large feature
- **Not yet:** a one-hour experiment: just build it and throw it away.

## What AI gets wrong here

- It fills gaps itself and does not say so. Write "list your assumptions".
- It also builds what is on the "later" list.
- It writes "fast and scalable" with no numbers.

## Checklist

- [ ] There is a one-page note
- [ ] The "must not" part is filled in
- [ ] Every requirement can be checked by hand

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Requirements first" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the idea and code and list what is unclear, contradictory or assumed, grouped as users, must, must not, numbers and later
2. PLAN (wait for my approval): write a one-page requirements note with measurable numbers and ask me only the questions that change the design
3. TEST: turn every "must" and "must not" into one check a person can do by hand

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Related topics:** [Capacity planning](capacity-planning.md) · [Choosing a stack](choose-a-stack.md) · [SLOs](../01-system-design/07-observability-and-operations/slos.md)

---

← [Systems thinking](systems-thinking.md) · [Architecture and systems thinking](README.md) · [Capacity planning](capacity-planning.md) →
