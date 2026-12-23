[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/timeouts.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/timeouts.md) · **Русский**

# Таймауты (Timeouts)

> Заранее решить, сколько вы готовы ждать ответа.

## Простыми словами

Вы ждёте друга в кафе. Не пришёл — через 20 минут уходите. Без предела вы просидели бы там весь день.

## Как это работает

1. Каждый сетевой вызов, запрос к базе и вызов ИИ получает максимальное время.
2. Время вышло — вызов отменяется, соединение освобождается.
3. Внутренние пределы короче внешних: база 5 с < API 10 с < браузер 15 с.
4. Для длинных ответов ИИ ограничивайте паузу между кусками текста, а не общее время.

### Пример кода

```ts
// Every outside call gets a deadline
const res = await fetch("https://api.example.com/rates", {
  signal: AbortSignal.timeout(3_000), // 3 seconds
});

// Postgres: stop a runaway query instead of blocking the pool
await sql`SET LOCAL statement_timeout = '5s'`;
```

## Реальный сценарий

Сайт берёт курс валют из внешнего API. Тот зависает. Таймаута нет, запросы висят минутами и держат все 20 соединений с базой. Предел в 3 секунды и вчерашний курс делают проблему незаметной.

## Когда это нужно

- **Нужно:** для каждого внешнего вызова без исключений
- **Пока не нужно:** для чистых вычислений в памяти.

## Где здесь ошибается ИИ

- Пишет `fetch` и вызовы SDK без предела времени.
- Везде ставит 30 секунд, хотя сама платформа обрывает на 10.
- Считает, что таймаут означает «не произошло». А платёж мог пройти.

## Чек-лист

- [ ] Нет внешних вызовов без предела
- [ ] Внутренние пределы короче внешних
- [ ] После таймаута проверяется статус платежа

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Timeouts" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list every network call, database query and LLM call with no timeout, and note the platform's own limit
2. PLAN (wait for my approval): propose a timeout for each so inner limits are shorter than outer ones
3. TEST: point one call at a server that never answers and expect a clean error within the limit

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Микросервисы падают? Нужен Circuit Breaker](https://www.youtube.com/watch?v=r0bTFRZS6n8) — balun.courses, 28:48 (RU)
- ▶ [Top 5 Microservices Resilience Patterns](https://www.youtube.com/watch?v=RfPNuaj5Ax0) — ByteMonk, 6:48 (EN)

**Связанные темы:** [Повторные попытки](retries.md) · [Предохранитель](circuit-breakers.md) · [Задержка](../09-networking-and-protocols/latency.md) · [Пул соединений](../05-databases-and-data/connection-pooling.md)

---

← [Предохранитель](circuit-breakers.md) · [Надёжность и устойчивость](README.md) · [Повторные попытки](retries.md) →
