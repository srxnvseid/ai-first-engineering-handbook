[Azərbaycanca](../../az/02-architecture/architecture-decisions.md) · [English](../../en/02-architecture/architecture-decisions.md) · **Русский**

# Записи решений (ADR) (Architecture decision records)

> Записывать важное техническое решение и его причину на одной странице.

## Простыми словами

В старом доме странная стена. Вы хотите её снести, но никто не говорит, что она держит крышу. ADR — надпись на стене: «На мне лежит крыша».

## Как это работает

1. На каждое решение один файл: `docs/decisions/007-files-in-r2.md`.
2. Четыре части: контекст, решение, почему не другие, последствия.
3. Старую запись не удаляют, а помечают «заменено».
4. ИИ-агент читает эту папку и не открывает тот же спор каждую сессию.

### Пример кода

```markdown
# 007. Store files in Cloudflare R2
Date: 2026-12-23   Status: accepted   Replaces: 003

## Context
Users download 2 TB a month. Egress on the old storage costs more than the storage.
## Decision
Move user files to R2. The database keeps only the key and the owner.
## Why not the others
S3: egress price. Supabase Storage: egress limit on our plan.
## Consequences
Good: no egress fee. Bad: one more account and one more key to rotate.
Look again if: storage passes 5 TB or we need on-the-fly video.
```

## Реальный сценарий

ИИ-агент в третий раз предлагает Redis. Команда дважды обсудила и отказалась, но нигде не записала. ADR на страницу и ссылка в `AGENTS.md` останавливают предложение.

## Когда это нужно

- **Нужно:** выбор, который трудно отменить (база, оплата, вход)
- **Пока не нужно:** цвет кнопки, маленькая библиотека.

## Где здесь ошибается ИИ

- Превращает запись в эссе на 6 страниц.
- Придумывает причины, которых не знает: велите писать «неизвестно».
- Пишет только плюсы.

## Чек-лист

- [ ] Записаны последние 5 крупных решений
- [ ] Записи лежат в том же репозитории
- [ ] `AGENTS.md` на них ссылается

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Architecture decision records" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find big decisions visible in the code (database, hosting, auth, payments, queues) that have no written reason
2. PLAN (wait for my approval): write a one-page record for the five most important ones from what the code and history show, and mark guesses as guesses
3. TEST: give the records to a fresh AI session, ask why each choice was made and check that it answers correctly

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Евгений Асламов. Зачем нужны и как помогают Architecture Decision Records](https://www.youtube.com/watch?v=MJgOU_xFK-o) — школа Бескова и Богачёвой Systems Education, 57:32 (RU)
- ▶ [Architecture Decision Records (ADR) as a LOG that answers "WHY?"](https://www.youtube.com/watch?v=6H6zfCNeqek) — CodeOpinion, 10:18 (EN)

**Связанные темы:** [Выбор стека](choose-a-stack.md) · [Сначала требования](requirements-first.md)

---

← [Монолит и микросервисы](monolith-and-microservices.md) · [Архитектура и системное мышление](README.md) · [Мультиарендность](multi-tenancy.md) →
