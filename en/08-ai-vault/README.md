[Azərbaycanca](../../az/08-ai-vault/README.md) · **English** · [Русский](../../ru/08-ai-vault/README.md)

# AI vault: one memory for every model

> Stop introducing yourself to Claude, ChatGPT, Gemini and Cursor again and again. One folder tells all of them who you are, how you work and where you stopped.

![How the vault works](../../assets/vault-flow.en.svg)

**In this section:** [Ready templates](templates.md) · [Connect the tools](connect-tools.md)

## Why files?

Every AI tool has its own memory, but they do not see each other and you do not control what is written there. A plain Markdown folder is yours: any model can read it, git keeps its versions, and nothing is lost when you change tools. This is called a **vault**. The most comfortable editor is [Obsidian](https://obsidian.md), which is free.

## Structure

```text
my-vault/
├─ AGENTS.md              AI always reads this: who I am, how we work (short)
├─ 00-Inbox/              raw ideas
├─ 10-Now/
│  ├─ last-session.md     what we did last time
│  ├─ progress.md         unfinished work and the next step
│  └─ daily/              one file per day
├─ 20-Projects/
│  └─ salon-app/          aim, stack, decisions, changes
├─ 30-Knowledge/          knowledge that fits any project
├─ 40-Me/                 style, preferences, skills
├─ skills/                repeated jobs (SKILL.md)
└─ templates/
```

## Set it up in 30 minutes

1. Install [Obsidian](https://obsidian.md) and create an empty vault.
2. Create the folders above. You do not need all of them: start with `AGENTS.md`, `10-Now` and one project.
3. Let AI write `AGENTS.md` with the interview prompt below.
4. [Connect your tools](connect-tools.md) to the folder.
5. Create a private git repo and commit once a day.

### The interview prompt

```text
You will write my AGENTS.md, the file every AI tool reads before working with me.
Interview me one question at a time, at most 12 questions: my work, languages, experience level,
how I like answers, what annoys me, tools I use, what you may do without asking and what you must never do.
Then write the file: at most 80 lines, only rules that change behaviour, each with a short reason.
Leave out passwords, document numbers, addresses, health and family details even if I mention them.
Show the file and wait for my corrections. Speak English with me, write the file in English.
```

## The daily rhythm

| When | Write |
| --- | --- |
| Starting | "Read `10-Now`. Where did we stop and what is the next step?" |
| After a decision | "Write this decision in the project's `decisions` file: what, why, what we rejected." |
| After correcting it | "Turn this into a general rule and show me. If I approve, add it to `AGENTS.md`." |
| Finishing | "Update `last-session.md` and `progress.md` so another AI can continue." |
| Once a month | "Find outdated, contradicting and repeated notes. List them, delete nothing." |

## Rules of a good note

- **One note, one topic.** The title says it all: "Why we do not use Redis".
- **The first two sentences** are a summary: AI decides from them whether to read on.
- **Describe today.** Correct the outdated part instead of adding "update" below.
- **Link:** `[[salon-app]]`. This is how AI finds related notes.
- **Give the reason.** Not "we do not use X" but "we do not use X because…".

## Never put in the vault

> Passwords, API keys, card and document numbers, customers' personal data, other people's secrets. Every tool that reads the vault sends that text to a model provider. Keep secrets in a password manager and write only the name: "Resend key: in the password manager".

## How do I know it works?

Open a new chat in three different AI tools and ask the same question: "Who am I, what project am I on and what is the next step?" If the three answers match, the vault is ready.

- ▶ [How To Build The ULTIMATE AI Second Brain (Obsidian + Claude Code)](https://www.youtube.com/watch?v=4l8MXYUqGaA) — KJ Rainey, 58:33 (EN)
- ▶ [The Four Types of Memory Every AI Agent Needs](https://www.youtube.com/watch?v=BacJ6sEhqMo) — IBM Technology, 10:41 (EN)

---

[Home](../../README.en.md)
