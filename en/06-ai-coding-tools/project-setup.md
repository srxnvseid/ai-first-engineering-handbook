[Azərbaycanca](../../az/06-ai-coding-tools/project-setup.md) · **English** · [Русский](../../ru/06-ai-coding-tools/project-setup.md)

# Prepare a project for an AI agent

> One hour of preparation saves corrections every day.

## Files

```text
my-app/
├─ AGENTS.md              rules for every agent (Codex, Cursor, Gemini...)
├─ CLAUDE.md              optional; one line: @AGENTS.md
├─ DESIGN.md              colours, fonts, examples
├─ docs/
│  ├─ architecture.md     a Mermaid diagram
│  └─ decisions/          ADR notes
├─ .agents/skills/        repeated jobs
└─ .env.example           names without values
```

Recent versions of Claude Code read `AGENTS.md` on their own when the project has no `CLAUDE.md`. If you have both, keep the line `@AGENTS.md` in `CLAUDE.md`.

## A ready AGENTS.md

```markdown
# Project
Booking app for beauty salons. Next.js 16, Supabase, Tailwind. Languages: az (default), ru, en.

## Commands
- Install: `npm ci`   Run: `npm run dev`   Check: `npm run lint && npm test`

## Where things are
- `src/features/<name>/` one folder per feature, `src/lib/` shared code, `supabase/migrations/` database changes
- Architecture: docs/architecture.md   Decisions: docs/decisions/

## Rules
- Read the feature folder before changing it. Reuse what exists.
- More than 3 files or any database change: show a plan first and wait.
- Every table has row level security. Rights are checked on the server, never only in the UI.
- No new package without asking. No secrets in code, logs or chat.
- Finish with: files changed, how to check by hand, what you are unsure about.

## Never
- Run anything against the production database.
- Delete or weaken a test to make it pass.
```

**Rule:** each line must prevent a real mistake. Past 100 lines, move parts to separate files and link to them.

## Safe permissions (Claude Code example)

`.claude/settings.json`

```json
{
  "permissions": {
    "allow": ["Bash(npm run lint)", "Bash(npm test:*)", "Bash(git status)", "Bash(git diff:*)"],
    "ask": ["Bash(git push:*)", "Bash(npm install:*)"],
    "deny": ["Read(./.env)", "Read(./.env.*)", "Bash(supabase db push:*)"]
  }
}
```

## Check: is the agent ready?

Open a fresh session and ask these four questions. A wrong answer shows which line `AGENTS.md` is missing.

1. How do I run and check the project?
2. Where should a file for a new feature go?
3. What are the steps to change the database?
4. What may you not do without asking me?

---

[← Section](README.md) · [Home](../../README.en.md)
