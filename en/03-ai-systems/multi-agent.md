[Azərbaycanca](../../az/03-ai-systems/multi-agent.md) · **English** · [Русский](../../ru/03-ai-systems/multi-agent.md)

# Multi-agent systems

> Splitting a big job between several agents, each with its own context.

## In plain words

In a library three helpers search three shelves at once and you combine the notes: fast. But if three people write one letter together, you get three styles and contradictions.

## How it works

1. **Parallel reading:** research, code search. Works well.
2. **Writer and reviewer:** one builds, another with fresh eyes looks for mistakes. Very useful.
3. **Parallel writing:** two agents on the same files is risky; use separate folders (`git worktree`).
4. A sub-agent does not know what the lead knows: the task must be written in full.

```mermaid
flowchart TB
L[Lead agent] --> A[Research 1] & B[Research 2] & C[Research 3]
A & B & C --> L
L --> R[Reviewer] --> O[Result]
```

## Real scenario

Market research: one agent reads 12 competitors in a row, its context fills and the last 5 are shallow. A lead gives 3 competitors to each of 4 sub-agents, and each returns the same table. Time falls 4 times while tokens grow about 3 times. Worth it for research, not for a small fix.

## When you need it

- **You need it:** the job splits into independent parts
- **Not yet:** steps depend on each other: one agent.

## What AI gets wrong here

- It sets up a role play of "architect, developer, tester, manager" and does not measure the gain.
- It tells a sub-agent "continue this" without the needed information.
- It gives every sub-agent the most expensive model.

## Checklist

- [ ] Each agent has a clear output format
- [ ] One owner makes the final decision
- [ ] It was compared with a single agent

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Multi-agent systems" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe the task and show which parts are independent, which share files or decisions, and what one agent with a good context already achieves
2. PLAN (wait for my approval): if several agents are justified, define each one's goal, input, output format, budget and the single owner of the final result
3. TEST: compare one agent and the group on five tasks by quality, time and total tokens

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Multi Agent Systems Explained: How AI Agents & LLMs Work Together](https://www.youtube.com/watch?v=sWH0T4Zez6I) — IBM Technology, 7:57 (EN)

**Related topics:** [AI agents](agents.md) · [Context engineering](context-engineering.md) · [Race conditions](../01-system-design/04-concurrency-and-memory/race-conditions.md) · [Agent memory](agent-memory.md)

---

← [AI agents](agents.md) · [AI systems](README.md) · [Agent memory](agent-memory.md) →
