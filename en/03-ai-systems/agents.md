[Azərbaycanca](../../az/03-ai-systems/agents.md) · **English** · [Русский](../../ru/03-ai-systems/agents.md)

# AI agents

> A program that takes a goal, chooses the next step itself, uses tools and checks the result.

![AI agents](../../assets/agent-loop.en.svg)

## In plain words

A script is a recipe: step 1, 2, 3. An agent is a cook who looks in the fridge, decides by what is there, tastes and corrects. If the recipe is enough, hiring a cook is expensive.

## How it works

1. The loop: look → think → use a tool → look at the result → go on or stop.
2. **Workflow:** you write the steps; cheap and predictable.
3. **Agent:** the model chooses the steps; flexible but expensive.
4. Always set limits: number of steps, money, time, rights and a stop condition.

## Real scenario

An agent is built to sort emails: 40 seconds and $0.20 per email. A fixed flow (classify → extract fields → save) does it in 3 seconds for $0.004. The agent stays only for "investigate this customer's problem", where the steps are not known in advance.

## When you need it

- **You need it:** the path is unknown and the result can be checked (code, research)
- **Not yet:** you can write the steps: build a workflow.

## What AI gets wrong here

- It suggests an agent for every problem.
- It sets no stop condition or spending limit.
- It accepts the agent's "done" without a check.

## Checklist

- [ ] There are limits on steps, time and money
- [ ] Irreversible actions need approval
- [ ] Every step is logged

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "AI agents" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): write what the agent decides alone, its tools, step and money limits, stop conditions and what it can break
2. PLAN (wait for my approval): show whether a fixed workflow would do the same job, and if an agent is needed propose the smallest one with limits, approvals and a log of each step
3. TEST: run 20 real tasks including impossible ones and report success, cost, steps and the worst thing it tried

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk) — AI Engineer, 15:09 (EN)

**Related topics:** [Tool calling](tool-calling.md) · [Multi-agent systems](multi-agent.md) · [Evals](evals.md) · [Context engineering](context-engineering.md)

**Further reading:** [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

---

← [MCP](mcp.md) · [AI systems](README.md) · [Multi-agent systems](multi-agent.md) →
