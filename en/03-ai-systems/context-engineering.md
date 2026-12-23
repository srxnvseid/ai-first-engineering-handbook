[Azərbaycanca](../../az/03-ai-systems/context-engineering.md) · **English** · [Русский](../../ru/03-ai-systems/context-engineering.md)

# Context engineering

> Making sure the model sees exactly the information it needs at each step.

![Context engineering](../../assets/context-window.en.svg)

## In plain words

You do not give a surgeon the archive of the whole hospital. On the table are this patient's tests, one scan and the needed tools. Too many papers are as dangerous as missing ones.

## How it works

1. **Always loaded:** short rules (`AGENTS.md`), a map of the project.
2. **On demand:** docs, skills, files that the agent looks up itself.
3. **Kept outside:** the plan and notes in a file.
4. **Cleared:** long tool results, finished work.
5. There are four kinds of failure: wrong facts, extra facts, contradictions and stale facts.

## Real scenario

`AGENTS.md` has 900 lines and half are out of date. The agent talks about a deleted folder and forgets the testing rule. The file is cut to 80 lines and the rest moves to topic files that are read when needed. Corrections drop by half.

## When you need it

- **You need it:** you work with an AI agent daily or build one
- **Not yet:** a single question and answer.

## What AI gets wrong here

- It adds a new rule after every mistake and never removes old ones.
- It connects 40 tools at once: choosing gets harder and tokens are wasted.
- A wrong assumption stays in a long chat and affects every answer: open a fresh session.

## Checklist

- [ ] Always-loaded instructions are under 150 lines
- [ ] Every rule is still true
- [ ] A new task gets a new session

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Context engineering" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list everything my agent sees at the start and during work (rules, files, tools, results, history) with its token size, and mark what is stale, repeated, contradictory or unused
2. PLAN (wait for my approval): propose what stays always loaded, what loads on demand, what goes to notes and when to start fresh
3. TEST: repeat three real tasks and compare success, tokens and the number of my corrections

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Context Engineering for AI Agents: 4 Failure Modes to Avoid](https://www.youtube.com/watch?v=BwXremQ-i6I) — IBM Technology, 10:21 (EN)

**Related topics:** [Tokens and context](tokens-and-context.md) · [Agent memory](agent-memory.md) · [RAG](rag.md) · [Architecture diagrams](../02-architecture/architecture-diagrams.md)

---

← [Prompt engineering](prompt-engineering.md) · [AI systems](README.md) · [Structured output](structured-output.md) →
