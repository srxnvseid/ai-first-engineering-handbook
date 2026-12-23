[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/deadlocks.md) · [English](../../../en/01-system-design/04-concurrency-and-memory/deadlocks.md) · **Русский**

# Взаимная блокировка (Deadlocks)

> Две задачи ждут друг друга, и ни одна не заканчивается.

## Простыми словами

Две машины встретились лоб в лоб в узком переулке. Каждый говорит: «Сначала сдай ты». Если никто не уступит, оба так и останутся.

## Как это работает

1. Первая транзакция держит строку X и ждёт Y.
2. Вторая держит Y и ждёт X.
3. Postgres замечает это примерно за секунду и отменяет одну с ошибкой `40P01`.
4. Решение: все блокируют строки в одном порядке.

```mermaid
flowchart LR
A[Перевод 1] -->|держит| X[(Счёт X)]
A -.->|ждёт| Y[(Счёт Y)]
B[Перевод 2] -->|держит| Y
B -.->|ждёт| X
```

### Пример кода

```sql
begin;
-- always lock rows in the same order, whoever sends to whom
select id from accounts where id in ($1, $2) order by id for update;
update accounts set balance = balance - $3 where id = $1;
update accounts set balance = balance + $3 where id = $2;
commit;
```

## Реальный сценарий

Айсель переводит деньги Камрану, а Камран в тот же миг — Айсель. Код блокирует сначала отправителя, потом получателя, то есть порядок обратный. 10–15 переводов в день кончаются «неизвестной ошибкой». Если всегда начинать с меньшего ID, проблема уходит.

## Когда это нужно

- **Нужно:** одна транзакция меняет несколько строк
- **Пока не нужно:** каждый запрос трогает одну строку.

## Где здесь ошибается ИИ

- Не повторяет `40P01` и показывает «500».
- Вызывает внешний API при открытой транзакции и держит блокировку секундами.
- В массовом обновлении берёт строки в случайном порядке.

## Чек-лист

- [ ] Строки всегда блокируются в одном порядке
- [ ] Транзакции короткие
- [ ] `40P01` повторяется автоматически

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Deadlocks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find transactions that lock several rows or tables and compare their order, and find slow work inside transactions
2. PLAN (wait for my approval): propose one fixed lock order, shorter transactions, lock_timeout and a retry for error 40P01
3. TEST: run opposite transfers in parallel 100 times and expect no lost money and no stuck request

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Deadlock Взаимная блокировка – Многопоточное программирование – C++ #8](https://www.youtube.com/watch?v=KJ1CnT7XY74) — #SimpleCode, 12:35 (RU)
- ▶ [All Postgres Locks Explained – A Deep Dive](https://www.youtube.com/watch?v=URwmzTeuHdk) — Hussein Nasser, 48:23 (EN)

**Связанные темы:** [Пессимистичная блокировка](pessimistic-locking.md) · [Состояние гонки](race-conditions.md) · [Таймауты](../02-reliability-and-resilience/timeouts.md) · [Повторные попытки](../02-reliability-and-resilience/retries.md)

---

← [Состояние гонки](race-conditions.md) · [Параллельность и память](README.md) · [Потокобезопасность](thread-safety.md) →
