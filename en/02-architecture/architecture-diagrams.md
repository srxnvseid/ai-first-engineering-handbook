[Azərbaycanca](../../az/02-architecture/architecture-diagrams.md) · **English** · [Русский](../../ru/02-architecture/architecture-diagrams.md)

# Architecture diagrams

> A simple picture that shows the system at a glance and lives next to the code.

## In plain words

A metro map does not show streets and trees, only stations and lines. That is why it is useful. A good diagram also leaves out the extra.

## How it works

1. **Level 1, context:** users, your system, outside services.
2. **Level 2, containers:** site, database, queue, storage. For most people these two are enough.
3. Every arrow says what travels on it.
4. Mermaid is text: it lives in git, GitHub shows it as a picture, and AI can read and update it.

### Code example

```text
flowchart LR
  user[Client phone] -->|HTTPS| web[Next.js on Vercel]
  web -->|SQL, RLS| db[(Supabase Postgres)]
  web -->|signed link| files[Cloudflare R2]
  web -->|job| queue[Inngest]
  queue -->|prompt| llm[Claude API]
  queue -->|SMS| sms[1sms.az]
```

## Real scenario

A new developer joins. There are no docs, and understanding the system takes 2 weeks. With one Mermaid diagram in the repo it takes a day. The AI agent gets the same diagram and does not build a second queue next to the existing one.

## When you need it

- **You need it:** the system has more than 3 parts
- **Not yet:** a one-page site.

## What AI gets wrong here

- It draws parts that are not in the code because "it is usually like that".
- It shows every class and function, and the picture is unreadable.
- It leaves arrows without labels.

## Checklist

- [ ] The diagram is in the `README` or `docs`
- [ ] Every arrow has a label
- [ ] It is updated with each big change

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Architecture diagrams" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the code and list real parts, outside services, data stores and the protocol on every connection, and note anything you could not confirm
2. PLAN (wait for my approval): draw one context diagram and one container diagram in Mermaid with a sentence for each arrow
3. TEST: pick three arrows at random and show the exact code line that proves each one

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Related topics:** [Systems thinking](systems-thinking.md) · [Architecture decision records](architecture-decisions.md) · [Context engineering](../03-ai-systems/context-engineering.md)

---

← [Multi-tenancy](multi-tenancy.md) · [Architecture and systems thinking](README.md)
