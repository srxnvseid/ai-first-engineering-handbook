[Azərbaycanca](../../az/03-ai-systems/agent-memory.md) · **English** · [Русский](../../ru/03-ai-systems/agent-memory.md)

# Agent memory

> Keeping knowledge that must survive between sessions in files or a database.

![Agent memory](../../assets/vault-flow.en.svg)

## In plain words

An employee who loses their memory every night. They are clever but remember nothing in the morning. You give them a notebook: decisions, habits, unfinished work. If the notebook is old, it leads them the wrong way.

## How it works

1. **Working memory:** the current chat.
2. **Events:** what was done, where we stopped (`Progress.md`).
3. **Knowledge:** the project, decisions, preferences.
4. **Skills:** step-by-step jobs.
5. Only a short index loads at the start; the rest is read when needed.

## Real scenario

One week you use Claude Code, then Codex, and explain the project each time. With "last session" and "work left" files in a shared folder the second agent continues in 30 seconds. You need 4 Markdown files, not a database. The full guide is in [AI vault](../08-ai-vault/README.md).

## When you need it

- **You need it:** a project takes more than a day or you use several AI tools
- **Not yet:** a one-time job.

## What AI gets wrong here

- It writes everything and deletes nothing, so old facts are read as new ones.
- It stores passwords and customer data.
- It builds a vector database on day one.

## Checklist

- [ ] Every note has a date
- [ ] An outdated note is corrected, not added to
- [ ] There are no secrets or personal data

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Agent memory" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what the agent should remember between sessions and where it is kept now, and mark secrets, personal data, stale facts and things the code already says
2. PLAN (wait for my approval): propose a small file-based memory with an index, a format, rules for writing, updating and deleting
3. TEST: start three fresh sessions with real tasks and count how often I repeat myself and how often old facts mislead the agent

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [The Four Types of Memory Every AI Agent Needs](https://www.youtube.com/watch?v=BacJ6sEhqMo) — IBM Technology, 10:41 (EN)

**Related topics:** [Context engineering](context-engineering.md) · [Multi-agent systems](multi-agent.md) · [RAG](rag.md)

---

← [Multi-agent systems](multi-agent.md) · [AI systems](README.md) · [Evals](evals.md) →
