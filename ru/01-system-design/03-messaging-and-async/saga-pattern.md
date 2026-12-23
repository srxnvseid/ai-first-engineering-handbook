[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/saga-pattern.md) · [English](../../../en/01-system-design/03-messaging-and-async/saga-pattern.md) · **Русский**

# Паттерн «Сага» (Saga pattern)

> Разбить долгую операцию на шаги и для каждого написать шаг отмены.

## Простыми словами

Вы планируете поездку: билет, отель, машина. Машины нет. Время назад не повернуть, но можно отменить отель и сдать билет. Сага — список таких отмен.

## Как это работает

1. Каждый шаг сохраняется в своей системе.
2. Если шаг не удался, для прежних выполняется обратное действие: оплата → возврат.
3. **Оркестрация:** один координатор вызывает шаги (легко следить). **Хореография:** сервисы реагируют на события.
4. Необратимые шаги (письмо, SMS) ставят последними.

```mermaid
flowchart LR
A[Номер] --> B[Оплата] --> C[Трансфер]
C -. сбой .-> D[Вернуть деньги] --> E[Освободить номер]
```

## Реальный сценарий

ИИ-агент бронирует поездку: билет куплен, отель не найден. Без саги у клиента остаётся ненужный билет. С сагой агент отменяет его и спрашивает: «Сменим дату?» Inngest, Trigger.dev и Temporal хранят это состояние за вас.

## Когда это нужно

- **Нужно:** операция проходит через несколько сервисов и длится минуты или дни
- **Пока не нужно:** всё в одной базе.

## Где здесь ошибается ИИ

- Забывает, что и шаг отмены может не сработать.
- Хранит состояние в памяти, и сбой оставляет сагу на полпути.
- Пишет клиенту «готово» раньше последнего шага.

## Чек-лист

- [ ] У каждого шага есть идемпотентная отмена
- [ ] Состояние хранится в базе
- [ ] О зависшей саге приходит оповещение

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Saga pattern" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe each multi-step flow and its undo step, and mark steps that cannot be undone
2. PLAN (wait for my approval): choose orchestration or events, the state table, timeouts and the order that puts irreversible steps last
3. TEST: fail each step in turn and check the final state after compensation

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Saga Pattern – Distributed Transactions – Microservices](https://www.youtube.com/watch?v=d2z78guUR4g) — ByteMonk, 17:18 (EN)

**Связанные темы:** [Распределённые транзакции](distributed-transactions.md) · [Идемпотентность](../02-reliability-and-resilience/idempotency.md) · [Событийная архитектура](event-driven-architecture.md) · [ИИ-агенты](../../03-ai-systems/agents.md)

---

← [Распределённые транзакции](distributed-transactions.md) · [Сообщения и асинхронность](README.md) · [Очередь недоставленных сообщений](dead-letter-queues.md) →
