[Azərbaycanca](../../az/06-ai-coding-tools/pro-practices.md) · **English** · [Русский](../../ru/06-ai-coding-tools/pro-practices.md)

# How professionals work with AI

> 12 habits. Each solves one problem and can be started today.

![The work loop with AI](../../assets/agent-loop.en.svg)

## The path of one task

```mermaid
flowchart LR
  A[Explore] --> B[Plan] --> C[Write a small step] --> D[Check] --> E[Read and accept]
  D -->|error| C
  E --> F[Commit]
```

| # | Habit | Why |
| --- | --- | --- |
| 1 | **Explore before code.** "Change nothing, read and explain first." | Without knowing the project AI builds the same thing twice. |
| 2 | **Approve a plan.** If more than three files change, ask for a plan. | Fixing a mistake takes 1 minute in a plan and 1 hour in code. |
| 3 | **Give a way to check.** A test, a screenshot or the expected result. | An agent that can check itself finds its own mistakes. |
| 4 | **Small steps, frequent commits.** | Going back is one command. |
| 5 | **A fresh session per task.** | An old chat eats tokens and pulls in the wrong direction. |
| 6 | **Stop after two failed tries.** Clear the chat and rewrite the task. | The third try is built on the same wrong assumption. |
| 7 | **Keep rules in a file:** `AGENTS.md`. | You do not write the same correction twice. |
| 8 | **Turn repetition into a skill.** Write down what you did three times. | Knowledge is not lost in the chat. |
| 9 | **Review with fresh eyes.** Let a new session or another model read the diff. | The model that wrote it believes its own mistake. |
| 10 | **Limit rights.** Close the live database, secrets and deletion. | An agent will make a mistake. The question is how much harm it can do. |
| 11 | **Do not accept code you do not understand.** "Explain this file in 5 sentences." | You will be the one fixing it at 3 in the morning. |
| 12 | **Work in parallel, but in separate folders:** `git worktree`. | Two agents do not break one file. |

## How to write a good task

| Weak | Strong |
| --- | --- |
| "Fix the login" | "When the session expires the user sees a white page. Look in `src/auth/`. First write a test that shows the bug, then fix it. Add no new packages." |
| "Make it look nice" | "Like the attached image, with the colours in `DESIGN.md`. When done, take screenshots at 375 and 1280 pixels and list the differences." |
| "Make it faster" | "`/orders` takes 4 seconds. Measure first and show the 3 slowest parts. Fix only the first, then measure again." |

## When reading a diff, look at

- [ ] Did files outside the task change?
- [ ] Is an error hidden: empty `catch`, deleted test, `any`?
- [ ] If there is a new package, does it exist and is it maintained?
- [ ] Are rights checked on the server?
- [ ] Did a key or password slip in?

## Sources

- [Claude Code best practices](https://code.claude.com/docs/en/best-practices) · [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [humanlayer/12-factor-agents](https://github.com/humanlayer/12-factor-agents) · [obra/superpowers](https://github.com/obra/superpowers) · [agents.md](https://agents.md)

- ▶ [Claude Code - Full Tutorial for Beginners](https://www.youtube.com/watch?v=ntDIxaeo3Wg) — Tech With Tim, 35:49 (EN)
- ▶ [Full Course: Spec-Driven Development with Coding Agents](https://www.youtube.com/watch?v=hy8UstR2NEg) — DeepLearningAI, 1:01:34 (EN)
- ▶ [Context Engineering for AI Agents: 4 Failure Modes to Avoid](https://www.youtube.com/watch?v=BwXremQ-i6I) — IBM Technology, 10:21 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
