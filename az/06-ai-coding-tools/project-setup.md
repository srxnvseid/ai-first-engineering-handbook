**Azərbaycanca** · [English](../../en/06-ai-coding-tools/project-setup.md) · [Русский](../../ru/06-ai-coding-tools/project-setup.md)

# Layihəni AI agentə hazırlamaq

> Bir saatlıq hazırlıq hər günkü düzəlişləri azaldır.

## Fayllar

```text
my-app/
├─ AGENTS.md              hamı üçün qaydalar (Codex, Cursor, Gemini...)
├─ CLAUDE.md              istəyə bağlı; bir sətir: @AGENTS.md
├─ DESIGN.md              rənglər, şriftlər, nümunələr
├─ docs/
│  ├─ architecture.md     Mermaid sxemi
│  └─ decisions/          ADR qeydləri
├─ .agents/skills/        təkrarlanan işlər
└─ .env.example           adlar var, dəyərlər yoxdur
```

Claude Code-un yeni versiyaları `AGENTS.md`-ni özü oxuyur, əgər layihədə `CLAUDE.md` yoxdursa. İkisi də varsa, `CLAUDE.md`-də `@AGENTS.md` sətri qalmalıdır.

## Hazır AGENTS.md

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

**Qayda:** hər sətir real bir səhvin qarşısını almalıdır. 100 sətri keçəndə bölmələri ayrı fayla çıxarın və keçid verin.

## Təhlükəsiz icazələr (Claude Code nümunəsi)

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

## Yoxlayın: agent hazırdırmı?

Təzə sessiya açın və bu dörd sualı verin. Səhv cavab `AGENTS.md`-də çatışmayan sətri göstərir.

1. Layihəni necə işə salım və yoxlayım?
2. Yeni funksiya üçün fayl harada olmalıdır?
3. Bazanı dəyişmək üçün hansı addımlar var?
4. Məndən icazəsiz nəyi edə bilməzsən?

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
