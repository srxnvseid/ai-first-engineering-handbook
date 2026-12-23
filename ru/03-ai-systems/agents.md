[Azərbaycanca](../../az/03-ai-systems/agents.md) · [English](../../en/03-ai-systems/agents.md) · **Русский**

# ИИ-агенты (AI agents)

> Программа, которая берёт цель, сама выбирает следующий шаг, пользуется инструментами и проверяет результат.

![ИИ-агенты (AI agents)](../../assets/agent-loop.ru.svg)

## Простыми словами

Скрипт — рецепт: шаг 1, 2, 3. Агент — повар: смотрит в холодильник, решает по тому, что есть, пробует и поправляет. Если рецепта достаточно, нанимать повара дорого.

## Как это работает

1. Цикл: посмотреть → подумать → применить инструмент → посмотреть результат → продолжить или остановиться.
2. **Workflow:** шаги пишете вы, дёшево и предсказуемо.
3. **Агент:** шаги выбирает модель, гибко, но дорого.
4. Обязательны пределы: шаги, деньги, время, права и условие остановки.

## Реальный сценарий

Для сортировки писем делают агента: 40 секунд и 0,20 $ за письмо. Фиксированный поток (классифицировать → извлечь поля → записать) — 3 секунды и 0,004 $. Агент остаётся только для «разберись в проблеме клиента», где шаги заранее неизвестны.

## Когда это нужно

- **Нужно:** путь неизвестен, а результат можно проверить (код, исследование)
- **Пока не нужно:** шаги можно написать: делайте workflow.

## Где здесь ошибается ИИ

- Предлагает агента для любой задачи.
- Не ставит условие остановки и предел расходов.
- Верит слову агента «готово» без проверки.

## Чек-лист

- [ ] Есть пределы шагов, времени и денег
- [ ] Необратимое требует подтверждения
- [ ] Каждый шаг записан в лог

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "AI agents" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): write what the agent decides alone, its tools, step and money limits, stop conditions and what it can break
2. PLAN (wait for my approval): show whether a fixed workflow would do the same job, and if an agent is needed propose the smallest one with limits, approvals and a log of each step
3. TEST: run 20 real tasks including impossible ones and report success, cost, steps and the worst thing it tried

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что Такое ИИ Агенты — Полный Гайд Для Новичка](https://www.youtube.com/watch?v=do5h6kUi7IA) — ИИшенка | AI Automation, 12:57 (RU)
- ▶ [How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk) — AI Engineer, 15:09 (EN)

**Связанные темы:** [Вызов инструментов](tool-calling.md) · [Мультиагентные системы](multi-agent.md) · [Evals (проверка ИИ)](evals.md) · [Инженерия контекста](context-engineering.md)

**Что почитать:** [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

---

← [MCP](mcp.md) · [ИИ-системы](README.md) · [Мультиагентные системы](multi-agent.md) →
