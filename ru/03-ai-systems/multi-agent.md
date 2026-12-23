[Azərbaycanca](../../az/03-ai-systems/multi-agent.md) · [English](../../en/03-ai-systems/multi-agent.md) · **Русский**

# Мультиагентные системы (Multi-agent systems)

> Разделить большую работу между несколькими агентами, у каждого свой контекст.

## Простыми словами

В библиотеке три помощника сразу ищут на трёх полках, вы сводите заметки: быстро. Но если трое вместе пишут одно письмо, выйдет три стиля и противоречия.

## Как это работает

1. **Параллельное чтение:** исследование, поиск по коду. Работает хорошо.
2. **Автор и проверяющий:** один делает, другой свежим взглядом ищет ошибки. Очень полезно.
3. **Параллельная запись:** два агента в одних файлах — риск; нужны отдельные папки (`git worktree`).
4. Подагент не знает того, что знает ведущий: задачу пишут полностью.

```mermaid
flowchart TB
L[Ведущий агент] --> A[Поиск 1] & B[Поиск 2] & C[Поиск 3]
A & B & C --> L
L --> R[Проверяющий] --> O[Результат]
```

## Реальный сценарий

Исследование рынка: один агент подряд читает 12 конкурентов, контекст заполняется, последние 5 поверхностны. Ведущий даёт четырём подагентам по 3 конкурента, каждый возвращает одинаковую таблицу. Времени в 4 раза меньше, токенов примерно в 3 раза больше. Для исследования выгодно, для мелкой правки нет.

## Когда это нужно

- **Нужно:** работа делится на независимые части
- **Пока не нужно:** шаги зависят друг от друга: один агент.

## Где здесь ошибается ИИ

- Устраивает ролевую игру «архитектор, разработчик, тестировщик, менеджер» и не измеряет пользу.
- Пишет подагенту «продолжи это», не дав данных.
- Даёт каждому подагенту самую дорогую модель.

## Чек-лист

- [ ] У каждого агента ясный формат ответа
- [ ] У итогового решения один владелец
- [ ] Сравнили с одним агентом

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Multi-agent systems" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe the task and show which parts are independent, which share files or decisions, and what one agent with a good context already achieves
2. PLAN (wait for my approval): if several agents are justified, define each one's goal, input, output format, budget and the single owner of the final result
3. TEST: compare one agent and the group on five tasks by quality, time and total tokens

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [LLM и мультиагентные сценарии в действии: автоматизация процессов / Андрей Кузнецов](https://www.youtube.com/watch?v=KhPtJIDBROs) — Yandex for Developers, 36:23 (RU)
- ▶ [Multi Agent Systems Explained: How AI Agents & LLMs Work Together](https://www.youtube.com/watch?v=sWH0T4Zez6I) — IBM Technology, 7:57 (EN)

**Связанные темы:** [ИИ-агенты](agents.md) · [Инженерия контекста](context-engineering.md) · [Состояние гонки](../01-system-design/04-concurrency-and-memory/race-conditions.md) · [Память агента](agent-memory.md)

---

← [ИИ-агенты](agents.md) · [ИИ-системы](README.md) · [Память агента](agent-memory.md) →
