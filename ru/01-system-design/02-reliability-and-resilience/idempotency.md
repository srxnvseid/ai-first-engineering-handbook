[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/idempotency.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/idempotency.md) · **Русский**

# Идемпотентность (Idempotency)

> Одно и то же действие, отправленное несколько раз, срабатывает как один раз.

## Простыми словами

Вы жмёте кнопку лифта пять раз, а он приезжает один. «Добавь 10 манатов на счёт» — не так: пять нажатий дадут 50. Идемпотентность превращает второе нажатие в первое.

## Как это работает

1. Клиент создаёт уникальный ключ на попытку, например UUID.
2. Сервер хранит его в уникальном столбце.
3. Тот же ключ пришёл снова — действие не выполняется, возвращается прежний ответ.
4. Если у платёжного сервиса есть своё поле для ключа, передайте и туда.

```mermaid
sequenceDiagram
participant C as Client
participant S as Server
C->>S: POST /pay (key: a1b2)
S-->>C: ответ потерян
C->>S: POST /pay (key: a1b2)
S-->>C: тот же результат, без второго списания
```

### Пример кода

```sql
create table payments (
  id              bigint generated always as identity primary key,
  idempotency_key text not null unique,
  order_id        bigint not null,
  amount          numeric(12,2) not null
);

-- the second identical request inserts nothing and returns no row
insert into payments (idempotency_key, order_id, amount)
values ($1, $2, $3)
on conflict (idempotency_key) do nothing
returning id;
```

## Реальный сценарий

Клиент оплачивает в метро заказ на 80 AZN, связь пропадает. Приложение пишет «ошибка», он нажимает снова. Без ключа — два списания и злой звонок. С ключом сервер узнаёт второй запрос и отвечает «уже оплачено».

## Когда это нужно

- **Нужно:** для платежей, заказов, бонусов, писем и входящих вебхуков
- **Пока не нужно:** для запросов только на чтение: они и так идемпотентны.

## Где здесь ошибается ИИ

- Сначала проверяет через `SELECT`, потом делает `INSERT`. Два параллельных запроса проходят проверку вместе. Нужно уникальное ограничение.
- Создаёт новый ключ при каждом нажатии и не узнаёт повтор.
- Забывает, что вебхук может прийти несколько раз.

## Чек-лист

- [ ] В базе есть уникальное ограничение
- [ ] Ключ создаётся в начале попытки и не меняется при повторе
- [ ] Два параллельных запроса дают один результат

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Idempotency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every action that must not happen twice (payment, order, email, credit, webhook) and what stops a duplicate today
2. PLAN (wait for my approval): choose where the key is created, the unique constraint, what is stored and for how long
3. TEST: send the same request twice in parallel and once more later, and expect one row, one charge and the same answer

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Алексей Окружко, Идемпотентность: что, где и как?](https://www.youtube.com/watch?v=E288VJrptkE) — Kolesa Group, 23:24 (RU)
- ▶ [Build a robust Payments service using Idempotency Keys](https://www.youtube.com/watch?v=m6DtqSb1BDM) — Arpit Bhayani, 16:36 (EN)

**Связанные темы:** [Повторные попытки](retries.md) · [Вебхуки](../03-messaging-and-async/webhooks.md) · [Очереди сообщений](../03-messaging-and-async/message-queues.md) · [Состояние гонки](../04-concurrency-and-memory/race-conditions.md)

---

← [Экспоненциальная задержка](exponential-backoff.md) · [Надёжность и устойчивость](README.md) · [Проверки здоровья](health-checks.md) →
