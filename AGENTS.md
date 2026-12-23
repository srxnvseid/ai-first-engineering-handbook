# AI-First Engineering Handbook: guide for AI agents

A handbook in three languages. `az/` (default), `en/` and `ru/` hold the same files at the same paths.
Read this file first, then open only the pages you need.

## Where to look

| The user asks about | Open (`<lang>` is az, en or ru: use the user's language) |
| --- | --- |
| Slow, crashing, growing app | `<lang>/01-system-design/01-traffic-and-scalability/`, `02-reliability-and-resilience/` |
| Payments, webhooks, duplicates, queues | `<lang>/01-system-design/03-messaging-and-async/`, `02-reliability-and-resilience/idempotency.md` |
| Database design, queries, migrations | `<lang>/01-system-design/05-databases-and-data/` |
| Login, secrets, attacks | `<lang>/01-system-design/08-security/` |
| Choosing a stack, diagrams, decisions | `<lang>/02-architecture/` |
| LLM features, RAG, agents, MCP, evals | `<lang>/03-ai-systems/` |
| "What does it cost", hosting, domains, email | `<lang>/04-services/`, `<lang>/05-google-cloud/` |
| Working with coding agents, skills | `<lang>/06-ai-coding-tools/`, `<lang>/07-skills-and-workflows/` |
| Memory across AI tools | `<lang>/08-ai-vault/` |
| n8n, Zapier | `<lang>/09-automation/` |
| Video, voice, campaigns | `<lang>/10-marketing-media/` |
| UI, components, 3D | `<lang>/11-design/` |
| "Is there a repo for this" | `<lang>/12-open-source/` |
| Free data for learning, testing or training AI | `<lang>/12-open-source/datasets.md` |
| An unknown word | `<lang>/00-start-here/glossary.md` |

## Reviewing a project with this handbook

1. **Audit.** Read the project first and change nothing. Pick at most 3 lessons that match its real risks.
   Go through each lesson's checklist. Every finding needs `file:line`. Write "not found" instead of guessing.
2. **Plan.** Order fixes by damage and effort. Prefer the smallest change. Respect "Not yet" in the lesson:
   do not add tools the project does not need. Wait for approval.
3. **Test.** Prove the fix with the lesson's test step and show the output.

Prices, limits, model names and star counts were checked on 2026-12-23. Confirm them on the official page before a decision about money.
Lesson code is a teaching example. Adapt names, versions and error handling to the project.

## Editing this handbook

- Change `az`, `en` and `ru` in the same commit. File names stay in English and identical in all three.
- Lesson headings, in order: plain explanation, how it works, real scenario, when you need it, what AI gets wrong, checklist, ready prompt, videos and sources.
- Plain everyday words, short sentences, one comparison from daily life. No marketing words.
- A price or limit needs a date and an official source. A video link must open and match the topic.
- Images are `assets/<name>.<lang>.svg`, one file per language. Diagrams with little text use Mermaid.
- Never add secrets, personal data, local paths, or copied text from other sites.
- Check links and language parity before you finish: `node scripts/check.mjs`
