[Azərbaycanca](../../az/02-architecture/monolith-and-microservices.md) · **English** · [Русский](../../ru/02-architecture/monolith-and-microservices.md)

# Monolith and microservices

> Choosing between one app for everything and many small separate services.

## In plain words

A small restaurant has one kitchen: chef, salads and desserts side by side. If each dish had its own building, waiters would walk all day. A separate building makes sense only for a large pastry factory.

## How it works

1. **Monolith:** one codebase, one deploy, one database. Simple and fast.
2. **Modular monolith:** the same, with clear borders inside. The best choice for most.
3. **Microservices:** separate code, database and deploy. In return you get network errors, tracing and DevOps work.
4. Good reasons to split: different load, another language or a separate team.

```mermaid
flowchart LR
subgraph M[Modular monolith]
A[Orders] --- B[Payments] --- C[Notifications]
end
M --> D[(Database)]
M -->|split only when needed| V[Video service]
```

## Real scenario

A team of 4 starts with 9 microservices. Renaming a button touches 3 repos. They merge everything into one modular app and deploy time falls from 40 minutes to 6. Only video processing stays separate, because it needs a GPU.

## When you need it

- **You need it:** teams wait for each other, or one part has a very different load
- **Not yet:** a team under 10 people: a monolith.

## What AI gets wrong here

- It suggests microservices to look "professional".
- It splits services but keeps one shared database, so you get the pain of both.
- It splits code into folders, but modules write to each other's tables.

## Checklist

- [ ] Every module has a clear border
- [ ] There is a measured reason to split
- [ ] One feature ships in one deploy

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Monolith and microservices" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): map modules, who calls whom, which tables each one touches and which parts change or scale differently
2. PLAN (wait for my approval): propose clear module boundaries inside one app and extract a service only where I can name the measured reason
3. TEST: add a check that forbids one module from importing another's internals and run the build

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [What Are Microservices Really All About? (And When Not To Use It)](https://www.youtube.com/watch?v=lTAcCNbJ7KE) — ByteByteGo, 4:45 (EN)

**Related topics:** [Choosing a stack](choose-a-stack.md) · [Service discovery](../01-system-design/06-deployment-and-cicd/service-discovery.md) · [Saga pattern](../01-system-design/03-messaging-and-async/saga-pattern.md) · [Circuit breakers](../01-system-design/02-reliability-and-resilience/circuit-breakers.md)

---

← [Choosing a stack](choose-a-stack.md) · [Architecture and systems thinking](README.md) · [Architecture decision records](architecture-decisions.md) →
