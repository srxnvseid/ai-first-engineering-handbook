[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/retries.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/retries.md) · **Русский**

# Повторные попытки (Retries)

> Повторная отправка запроса после временного сбоя.

## Простыми словами

Вы звоните другу, занято. Через минуту набираете снова. Но если слышите «номер не существует», хоть сто раз звоните — не поможет.

## Как это работает

1. Смотрим на ошибку: таймаут, `429`, `5xx` могут быть временными; `400`, `401`, `404` повтором не исправить.
2. Пауза между попытками растёт.
3. Число попыток ограничено, обычно 3.
4. Если повторяется запись, она должна быть идемпотентной.

```mermaid
flowchart LR
A[Ошибка] --> Q{ Временная? }
Q -->|timeout, 429, 5xx| R[Подождать и повторить]
Q -->|400, 401, 404| S[Стоп]
```

## Реальный сценарий

API для писем о заказах несколько раз в день на секунду отдаёт `503`. Без повторов 30 клиентов в день не получают чек. Три попытки с паузами 1, 2 и 4 секунды сводят это к нулю.

## Когда это нужно

- **Нужно:** вы читаете по сети или делаете идемпотентные записи
- **Пока не нужно:** повтор вредит, а ключа идемпотентности нет.

## Где здесь ошибается ИИ

- Повторяет любую ошибку, даже неверный пароль.
- Ставит по 3 попытки в SDK, сервисе и очереди: 3 × 3 × 3 = 27 запросов.
- Не читает заголовок `Retry-After`.

## Чек-лист

- [ ] Повторяются только временные ошибки
- [ ] Повторы делает только один слой
- [ ] Если последняя попытка неудачна, задача не теряется

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Retries" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find calls that never retry, retry forever, retry on 4xx, or retry in several layers at once
2. PLAN (wait for my approval): choose which errors to retry, how many times and in which single layer
3. TEST: return two 503 answers then a 200 and expect success with exactly three calls, and one call only for a 400

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [😱 ПОСТАВИЛИ НА КОЛЕНИ... СЕРВЕР! Как Resilience4j Retry спасает от лавины запросов?](https://www.youtube.com/watch?v=FKwJes7RQPk) — Java полегче!, 11:29 (RU)
- ▶ [Retry Strategies: Exponential Backoff & Jitter Explained](https://www.youtube.com/watch?v=NByH-cau97A) — CodeLucky, 4:28 (EN)

**Связанные темы:** [Экспоненциальная задержка](exponential-backoff.md) · [Идемпотентность](idempotency.md) · [Предохранитель](circuit-breakers.md) · [Очередь недоставленных сообщений](../03-messaging-and-async/dead-letter-queues.md)

---

← [Таймауты](timeouts.md) · [Надёжность и устойчивость](README.md) · [Экспоненциальная задержка](exponential-backoff.md) →
