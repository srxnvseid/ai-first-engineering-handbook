[Azərbaycanca](../../az/02-architecture/systems-thinking.md) · **English** · [Русский](../../ru/02-architecture/systems-thinking.md)

# Systems thinking

> Looking at the links, loops and delays between parts instead of the parts themselves.

## In plain words

The shower is cold, you turn up the hot water, the change is late, you turn it more, and then you get burned. Neither the tap nor the water is bad. The problem is the delay. Software behaves the same way.

## How it works

1. **Boundary:** what is inside the system and what is not?
2. **Flow:** what moves (requests, money, data) and where does it pile up?
3. **Loop:** what makes itself stronger and what calms itself down?
4. **Delay:** how long from a change to its effect?
5. **Bottleneck:** which single point holds everyone back?

```mermaid
flowchart LR
A[Slow answers] -->|+| B[Users press again]
B -->|+| C[Load grows]
C -->|+| A
```

## Real scenario

Deliveries are late in a courier app. The team buys a bigger server and nothing changes. Following the flow shows that restaurants see orders 9 minutes late because the notification is silent. One sound file makes delivery 7 minutes faster. The server was never the problem.

## When you need it

- **You need it:** a fix does not solve the problem or moves it elsewhere
- **Not yet:** the cause is clear and local, such as a typo.

## What AI gets wrong here

- It fixes the part you asked about and does not mention the effect on its neighbour.
- It treats the symptom: it raises a timeout instead of looking for the cause.
- It improves one number and does not say another got worse.

## Checklist

- [ ] There is a one-page map of the system
- [ ] The bottleneck is known by name
- [ ] Before each big change you ask "and then what happens?"

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Systems thinking" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the parts of the system, what flows between them and what each one waits for, then find loops where a problem makes itself bigger
2. PLAN (wait for my approval): choose one place where a small change breaks the worst loop and name the side effects
3. TEST: measure the whole user journey for a week before and after the change, not only the changed part

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Why Systems Thinking Is the Most Powerful Tech Skill](https://www.youtube.com/watch?v=hMarCPjGEuw) — Tiff In Tech, 7:22 (EN)

**Related topics:** [Exponential backoff](../01-system-design/02-reliability-and-resilience/exponential-backoff.md) · [Backpressure](../01-system-design/01-traffic-and-scalability/backpressure.md) · [Capacity planning](capacity-planning.md)

---

[Architecture and systems thinking](README.md) · [Requirements first](requirements-first.md) →
