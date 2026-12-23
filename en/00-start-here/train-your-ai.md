[Azərbaycanca](../../az/00-start-here/train-your-ai.md) · **English** · [Русский](../../ru/00-start-here/train-your-ai.md)

# Train your AI with this handbook

> 6 levels: from pasting one lesson to your own knowledge base. The first three are enough for most people.

## What does "train" mean?

You do not change the model itself. You give it the **right material** to read before it starts. It is like a new employee: you do not change their brain, you show them the rule book and past decisions. Changing the model itself ([fine-tuning](../03-ai-systems/fine-tuning.md)) is expensive and rarely needed.

![The context window](../../assets/context-window.en.svg)

## Level 1. Paste one lesson (2 minutes)

Give the text or file of a lesson to ChatGPT, Claude or Gemini:

```text
Read the attached lesson. Use it as the standard, not your general knowledge.
Compare my code below with its checklist. For each item answer: yes, no or cannot tell, with the line that proves it.
Then name the one fix with the biggest effect. Change nothing yet. Reply in English.
```

## Level 2. Connect it to a project (10 minutes)

Put the handbook next to your projects and add this to the project's `AGENTS.md`. The agent does not read the whole handbook, only the lesson it needs.

```markdown
## Engineering handbook
Folder: ../ai-first-engineering-handbook/en/
Before you design or review one of these, read the matching lesson and follow its checklist:
- payments, webhooks, retries: 01-system-design/02-reliability-and-resilience/idempotency.md
- login, roles, secrets: 01-system-design/08-security/
- slow pages, queries: 01-system-design/05-databases-and-data/database-indexing.md
- AI features: 03-ai-systems/ (start with structured-output.md and prompt-injection.md)
- choosing a paid service: 04-services/README.md, then confirm the price on the official page
Read at most 2 lessons per task. Say which lesson you used. If the code and the lesson disagree, tell me.
```

## Level 3. Turn a lesson into a skill (15 minutes)

```text
Read en/01-system-design/08-security/README.md and the lessons it links to.
Create .agents/skills/security-check/SKILL.md for my stack: [stack].
Description: say when to use it (before launch, after changes to login, uploads, payments or roles).
Body: at most 60 lines, numbered steps, each with the command or file to look at in MY project and what a pass looks like.
Leave out anything you already know in general. End with the output format: a table with finding, file:line, severity, fix.
Then test it on this repository and show me what it found.
```

→ [How to write a skill](../07-skills-and-workflows/write-a-skill.md)

## Level 4. A study assistant (20 minutes)

Upload all files of one section to [Gemini Notebook](https://notebooklm.google.com) (formerly NotebookLM) or a Claude/ChatGPT Project. Ask for a podcast, a quiz and interview questions.

```text
You are my teacher. Use only the uploaded lessons. Ask me one question at a time, from easy to hard.
After my answer: say what was right, what was missing, and quote the lesson name. Do not give the answer before I try.
After 10 questions list my 3 weakest topics and give me one small exercise for each.
```

## Level 5. Join it with your own notes

Build an [AI vault](../08-ai-vault/README.md): the handbook holds general knowledge, the vault holds your projects and decisions. Write what you learned in your own words: "We solve idempotency with a unique index on `event_id` in `payments`".

## Level 6. Search for a team (RAG)

When there are thousands of documents and many people asking, build [RAG](../03-ai-systems/rag.md). This handbook itself does not need it: file names and section pages are enough.

## Check that it learned

Ask the same question with and without the handbook. If there is no difference, the material is only taking up space.

| Test question | A good answer contains |
| --- | --- |
| "Write the payment webhook" | signature check, duplicate protection by `event_id`, a quick 200 |
| "Add image upload" | size and type limits, a signed link, separate storage |
| "Build a chat bot" | a per-user limit, monthly cost, injection protection |

## The 7 best practices

1. Little but exact material: 2 lessons beat 20.
2. Show examples: one good and one bad.
3. Give the reason, not only the rule.
4. Require sources and allow "I don't know".
5. After each mistake add one rule and delete an old one.
6. Always have prices and versions checked on the official page.
7. Never put secrets or personal data in the material.

- ▶ [Context Engineering for AI Agents: 4 Failure Modes to Avoid](https://www.youtube.com/watch?v=BwXremQ-i6I) — IBM Technology, 10:21 (EN)
- ▶ [How AI agents & Claude skills work (Clearly Explained)](https://www.youtube.com/watch?v=S_oN3vlzpMw) — Greg Isenberg, 35:26 (EN)
- ▶ [What is Retrieval-Augmented Generation (RAG)?](https://www.youtube.com/watch?v=T-D1OfcDW1M) — IBM Technology, 6:36 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
