[Azərbaycanca](../../az/02-architecture/README.md) · **English** · [Русский](../../ru/02-architecture/README.md)

# Architecture and systems thinking

> Seeing the whole instead of the parts: what to build, how big, and why this way.

Part one taught you separate ideas. This part puts them together.

AI draws any architecture in a minute. Your job is to choose the one you **need**. So the order matters: first requirements, then numbers, then the simplest design, and only then technology names.

```mermaid
flowchart LR
P[Problem] --> R[Requirements] --> N[Numbers] --> S[Simplest design] --> D[Decision record] --> M[Measure and change]
M --> R
```

## Lessons

| # | Lesson | What it is about |
| --- | --- | --- |
| 1 | [Systems thinking](systems-thinking.md) | Looking at the links, loops and delays between parts instead of the parts themselves. |
| 2 | [Requirements first](requirements-first.md) | Writing on one page what is built, for whom and within what limits, before any code. |
| 3 | [Capacity planning](capacity-planning.md) | Estimating on paper how much load, storage and money a system will need. |
| 4 | [Choosing a stack](choose-a-stack.md) | Choosing languages, databases and services by requirements, not by fashion. |
| 5 | [Monolith and microservices](monolith-and-microservices.md) | Choosing between one app for everything and many small separate services. |
| 6 | [Architecture decision records](architecture-decisions.md) | Writing an important technical decision and its reason on one page. |
| 7 | [Multi-tenancy](multi-tenancy.md) | One program serves many companies and never mixes their data. |
| 8 | [Architecture diagrams](architecture-diagrams.md) | A simple picture that shows the system at a glance and lives next to the code. |

## Patterns behind real incidents

These are generalised teaching scenarios; the numbers are examples.

### Three users, twelve services

A team starts with microservices on AI's advice. Three months later there is no product, but there are 12 deploy pipelines. **Fix:** one app with clear modules inside.

### The decision nobody remembers

"Why do we have Redis?" The person who knew has left and nobody dares to remove it. **Fix:** a one-page note for each big decision.

### An improvement that made it worse

A bot is added to speed up support, customers write more, and the queue grows. **Fix:** look at the whole loop, not one number.

## Ready examples

[Reference architectures](reference-architectures.md): AI SaaS, marketplace, booking, chat and video calls, content factory. Each has a diagram, services, monthly cost and main risks.

---

[Home](../../README.en.md)
