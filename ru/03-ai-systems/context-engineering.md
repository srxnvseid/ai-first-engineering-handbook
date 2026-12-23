[Azərbaycanca](../../az/03-ai-systems/context-engineering.md) · [English](../../en/03-ai-systems/context-engineering.md) · **Русский**

# Инженерия контекста (Context engineering)

> Сделать так, чтобы на каждом шаге модель видела именно нужные данные.

![Инженерия контекста (Context engineering)](../../assets/context-window.ru.svg)

## Простыми словами

Хирургу не дают архив всей больницы. На столе анализы этого пациента, один снимок и нужные инструменты. Лишние бумаги так же опасны, как недостающие.

## Как это работает

1. **Всегда загружено:** короткие правила (`AGENTS.md`), карта проекта.
2. **По необходимости:** документы, навыки, файлы — агент ищет их сам.
3. **Хранится снаружи:** план и заметки в файле.
4. **Очищается:** длинные результаты инструментов, законченная работа.
5. Сбоев четыре вида: неверный факт, лишний факт, противоречие, устаревшее.

## Реальный сценарий

В `AGENTS.md` 900 строк, половина устарела. Агент говорит об удалённой папке и забывает правило о тестах. Файл сократили до 80 строк, остальное разнесли по темам и читают по необходимости. Правок стало вдвое меньше.

## Когда это нужно

- **Нужно:** вы каждый день работаете с ИИ-агентом или строите его
- **Пока не нужно:** один вопрос и ответ.

## Где здесь ошибается ИИ

- После каждой ошибки добавляет правило и не удаляет старые.
- Подключает сразу 40 инструментов: выбирать труднее, токены уходят.
- Неверное допущение остаётся в длинном чате и влияет на все ответы: откройте новую сессию.

## Чек-лист

- [ ] Постоянная инструкция короче 150 строк
- [ ] Каждое правило ещё верно
- [ ] Для новой задачи открывают новую сессию

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Context engineering" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list everything my agent sees at the start and during work (rules, files, tools, results, history) with its token size, and mark what is stale, repeated, contradictory or unused
2. PLAN (wait for my approval): propose what stays always loaded, what loads on demand, what goes to notes and when to start fresh
3. TEST: repeat three real tasks and compare success, tokens and the number of my corrections

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Context Engineering for AI Agents: 4 Failure Modes to Avoid](https://www.youtube.com/watch?v=BwXremQ-i6I) — IBM Technology, 10:21 (EN)

**Связанные темы:** [Токены и контекст](tokens-and-context.md) · [Память агента](agent-memory.md) · [RAG (ответы по документам)](rag.md) · [Схемы архитектуры](../02-architecture/architecture-diagrams.md)

---

← [Промпт-инжиниринг](prompt-engineering.md) · [ИИ-системы](README.md) · [Структурированный ответ](structured-output.md) →
