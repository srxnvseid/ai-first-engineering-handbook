[Azərbaycanca](../../az/06-ai-coding-tools/project-setup.md) · [English](../../en/06-ai-coding-tools/project-setup.md) · **Русский**

# Подготовить проект для ИИ-агента

> Час подготовки сокращает ежедневные правки.

## Файлы

```text
my-app/
├─ AGENTS.md              правила для всех агентов (Codex, Cursor, Gemini...)
├─ CLAUDE.md              по желанию; одна строка: @AGENTS.md
├─ DESIGN.md              цвета, шрифты, примеры
├─ docs/
│  ├─ architecture.md     схема Mermaid
│  └─ decisions/          записи ADR
├─ .agents/skills/        повторяемые работы
└─ .env.example           имена без значений
```

Новые версии Claude Code сами читают `AGENTS.md`, если в проекте нет `CLAUDE.md`. Если есть оба файла, оставьте в `CLAUDE.md` строку `@AGENTS.md`.

## Готовый AGENTS.md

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

**Правило:** каждая строка предотвращает реальную ошибку. Больше 100 строк — выносите разделы в файлы и ставьте ссылки.

## Безопасные права (пример Claude Code)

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

## Проверка: готов ли агент?

Откройте новую сессию и задайте четыре вопроса. Неверный ответ покажет, какой строки не хватает в `AGENTS.md`.

1. Как запустить и проверить проект?
2. Где должен лежать файл новой функции?
3. Какие шаги нужны, чтобы изменить базу?
4. Что нельзя делать без моего разрешения?

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
