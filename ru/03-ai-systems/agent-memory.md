[Azərbaycanca](../../az/03-ai-systems/agent-memory.md) · [English](../../en/03-ai-systems/agent-memory.md) · **Русский**

# Память агента (Agent memory)

> Хранить в файлах или базе знания, которые должны пережить сессию.

![Память агента (Agent memory)](../../assets/vault-flow.ru.svg)

## Простыми словами

Сотрудник, который каждую ночь теряет память. Он умён, но утром ничего не помнит. Вы даёте ему тетрадь: решения, привычки, незаконченное. Если тетрадь устарела, она уведёт не туда.

## Как это работает

1. **Рабочая память:** текущий чат.
2. **События:** что сделано, где остановились (`Progress.md`).
3. **Знания:** проект, решения, предпочтения.
4. **Навыки:** пошаговые работы.
5. В начале загружается только короткий индекс, остальное читают по необходимости.

## Реальный сценарий

Неделю вы работаете в Claude Code, потом в Codex и каждый раз объясняете проект. Если в общей папке есть файлы «последняя сессия» и «что осталось», второй агент продолжает за 30 секунд. Нужна не база, а 4 файла Markdown. Полная инструкция — в разделе [Память для ИИ](../08-ai-vault/README.md).

## Когда это нужно

- **Нужно:** проект длится дольше дня или у вас несколько ИИ-инструментов
- **Пока не нужно:** разовая работа.

## Где здесь ошибается ИИ

- Записывает всё и ничего не удаляет: старый факт читают как новый.
- Хранит в памяти пароли и данные клиентов.
- В первый день строит векторную базу.

## Чек-лист

- [ ] У каждой записи есть дата
- [ ] Устаревшую запись исправляют, а не дописывают
- [ ] Нет секретов и личных данных

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Agent memory" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list what the agent should remember between sessions and where it is kept now, and mark secrets, personal data, stale facts and things the code already says
2. PLAN (wait for my approval): propose a small file-based memory with an index, a format, rules for writing, updating and deleting
3. TEST: start three fresh sessions with real tasks and count how often I repeat myself and how often old facts mislead the agent

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [The Four Types of Memory Every AI Agent Needs](https://www.youtube.com/watch?v=BacJ6sEhqMo) — IBM Technology, 10:41 (EN)

**Связанные темы:** [Инженерия контекста](context-engineering.md) · [Мультиагентные системы](multi-agent.md) · [RAG (ответы по документам)](rag.md)

---

← [Мультиагентные системы](multi-agent.md) · [ИИ-системы](README.md) · [Evals (проверка ИИ)](evals.md) →
