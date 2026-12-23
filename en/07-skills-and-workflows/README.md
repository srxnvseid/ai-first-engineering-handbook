[Azərbaycanca](../../az/07-skills-and-workflows/README.md) · **English** · [Русский](../../ru/07-skills-and-workflows/README.md)

# Skills and workflows

> The 30 most useful skills for an AI agent and 10 ready workflows.

**In this section:** [10 workflows](workflows.md) · [Write your own skill](write-a-skill.md)

## What is a skill?

A skill is a folder with a `SKILL.md` file: instructions for one kind of job. At first the agent sees only its name and a one-sentence description. When a job matches, it reads the full text. So installing 30 skills is not the same as writing 30 long prompts. The same format works in Claude Code, Codex, Cursor, Gemini CLI and others: [agentskills.io](https://agentskills.io).

## The 30 most useful skills

The order follows everyday usefulness, not popularity; it is an editorial choice. Install commands come from each project's own page.

### Thinking and planning

| # | Skill | What it does | Source |
| --- | --- | --- | --- |
| 1 | brainstorming | Clarifies the idea with questions before code | superpowers |
| 2 | writing-plans | Splits work into small checkable steps | superpowers |
| 3 | executing-plans | Carries out the plan with stops | superpowers |
| 4 | spec-kit | Spec → plan → tasks → code | [github/spec-kit](https://github.com/github/spec-kit) |
| 5 | ponytail | Pushes for the smallest correct solution | [ponytail](https://github.com/DietrichGebert/ponytail) |

### Quality

| # | Skill | What it does | Source |
| --- | --- | --- | --- |
| 6 | systematic-debugging | Finds the cause without guessing | superpowers |
| 7 | test-driven-development | A failing test first, then code | superpowers |
| 8 | verification-before-completion | Asks for proof before "done" | superpowers |
| 9 | requesting-code-review | Has a fresh agent review the diff | superpowers |
| 10 | webapp-testing | Tests a local site in a browser | anthropics/skills |

### Code and stack

| # | Skill | What it does | Source |
| --- | --- | --- | --- |
| 11 | graphify | Turns a whole project into a graph you can ask | [graphify](https://github.com/Graphify-Labs/graphify) |
| 12 | react-best-practices | Speed rules for React and Next.js | vercel-labs/agent-skills |
| 13 | supabase-postgres-best-practices | Query, index and RLS rules | supabase/agent-skills |
| 14 | cloudflare | Correct setup of Workers, R2, D1 | cloudflare/skills |
| 15 | claude-api | Current syntax of the Claude API | anthropics/skills |
| 16 | mcp-builder | Build your own MCP server | anthropics/skills |
| 17 | using-git-worktrees | Separate folders for parallel work | superpowers |

### Design and media

| # | Skill | What it does | Source |
| --- | --- | --- | --- |
| 18 | impeccable | Critiques design and removes the "AI look" | [impeccable](https://github.com/pbakaus/impeccable) |
| 19 | frontend-design | Interfaces with character, not templates | anthropics/skills |
| 20 | web-design-guidelines | Accessibility and UX check | vercel-labs/agent-skills |
| 21 | diagram-design | Magazine-quality diagrams | [diagram-design](https://github.com/cathrynlavery/diagram-design) |
| 22 | hyperframes | Video from HTML | [hyperframes](https://github.com/heygen-com/hyperframes) |
| 23 | motion-design-skill | Timing and rhythm rules for motion | [LottieFiles](https://github.com/LottieFiles/motion-design-skill) |

### Knowledge and daily work

| # | Skill | What it does | Source |
| --- | --- | --- | --- |
| 24 | obsidian-skills | Works with Obsidian notes and bases | [obsidian-skills](https://github.com/obsidianmd/obsidian-skills) |
| 25 | claude-mem | Memory between sessions | [claude-mem](https://github.com/thedotmack/claude-mem) |
| 26 | docx, pdf, pptx, xlsx | Create and read office files | anthropics/skills |
| 27 | firecrawl | Read sites and do research | [firecrawl/skills](https://github.com/firecrawl/skills) |
| 28 | i-have-adhd | Puts the answer first, numbers the steps | [i-have-adhd](https://github.com/ayghri/i-have-adhd) |
| 29 | caveman | Short answers, fewer tokens | [caveman](https://github.com/JuliusBrussee/caveman) |
| 30 | skill-creator | Write and measure new skills | anthropics/skills |

## Installing

Inside Claude Code (typed in the chat):

```text
/plugin install superpowers@claude-plugins-official
/plugin marketplace add anthropics/skills
/plugin install example-skills@anthropic-agent-skills
/plugin install document-skills@anthropic-agent-skills
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

In the terminal, for any agent (it asks which one):

```powershell
npx skills add vercel-labs/agent-skills
npx skills add supabase/agent-skills
npx skills add https://github.com/cloudflare/skills
npx skills add heygen-com/hyperframes
npx skills add cathrynlavery/diagram-design
npx skills add https://github.com/obsidianmd/obsidian-skills
npx impeccable install
```

```powershell
uv tool install graphifyy
graphify install
```

## How many should you install?

**Start with 5:** brainstorming, systematic-debugging, verification-before-completion, ponytail and one for your stack. Add others only when a need appears. Only names and descriptions stay loaded, but with 200 of them the agent picks the wrong one.

> **Safety.** A skill can run code. Read `SKILL.md` and the `scripts/` folder before installing, use sources you know, and do not install unknown "3,000 skills" bundles whole.

More: [anthropics/skills](https://github.com/anthropics/skills) · [obra/superpowers](https://github.com/obra/superpowers) · [affaan-m/ECC](https://github.com/affaan-m/ECC) · [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) · [agentic-awesome-skills](https://github.com/sickn33/agentic-awesome-skills) · [skills.sh](https://skills.sh)

- ▶ [How AI agents & Claude skills work (Clearly Explained)](https://www.youtube.com/watch?v=S_oN3vlzpMw) — Greg Isenberg, 35:26 (EN)
- ▶ [Full Course: Spec-Driven Development with Coding Agents](https://www.youtube.com/watch?v=hy8UstR2NEg) — DeepLearningAI, 1:01:34 (EN)

---

[Home](../../README.en.md)
