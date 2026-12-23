[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/distributed-locks.md) · [English](../../../en/01-system-design/04-concurrency-and-memory/distributed-locks.md) · **Русский**

# Распределённые блокировки (Distributed locks)

> Общая блокировка, которая позволяет делать работу только одному из нескольких серверов.

## Простыми словами

У переговорной один ключ, он на ресепшн. Кто взял ключ, того и комната. Через 30 минут ключ перестаёт работать, чтобы забывчивый человек не оставил всех снаружи.

## Как это работает

1. Сервер берёт блокировку в общем месте (Redis, Postgres) командой «создать, если нет».
2. У блокировки есть срок: сервер упал — она откроется сама.
3. При освобождении удаляется только блокировка со своим токеном.
4. Если возможны долгие зависания, каждой блокировке дают растущий номер и отклоняют записи со старым.

### Пример кода

```ts
const token = crypto.randomUUID();
// take the lock only if it is free; it opens by itself after 30 s
const ok = await redis.set("lock:invoice-run", token, { nx: true, ex: 30 });
if (!ok) return;                         // another server is already working
try {
  await createInvoices();                // still protected by unique (customer, month)
} finally {
  // delete only our own lock, never somebody else's
  await redis.eval(
    `if redis.call("get",KEYS[1])==ARGV[1] then return redis.call("del",KEYS[1]) end`,
    ["lock:invoice-run"], [token],
  );
}
```

## Реальный сценарий

Три сервера создают счета 1-го числа. Без блокировки клиент получит 3 счёта, с ней — 1. А `unique (customer_id, month)` в базе не пустит второй счёт, даже если блокировка подведёт.

## Когда это нужно

- **Нужно:** с общим ресурсом должен работать один
- **Пока не нужно:** уникальное ограничение даёт тот же результат: оно проще и надёжнее.

## Где здесь ошибается ИИ

- Не ставит срок, и при падении сервера работа встаёт навсегда.
- При освобождении удаляет чужую блокировку.
- Считает блокировку единственной защитой, без ограничения в базе.

## Чек-лист

- [ ] У блокировки есть срок и владелец
- [ ] В базе есть последняя линия защиты
- [ ] При потере блокировки работа безопасно останавливается

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Distributed locks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find work that must run on one server only and every lock with no expiry, no owner token or unsafe release
2. PLAN (wait for my approval): decide whether a unique constraint is enough, or choose lock time, renewal and fencing
3. TEST: pause the holder longer than the lock time and check that its late write is refused

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [System Design - Распределенные блокировки – BACKEND разработка](https://www.youtube.com/watch?v=kSHb0APPqbs) — Владимир Балун, 9:23 (RU)
- ▶ [21: Distributed Locking – Systems Design Interview Questions With Ex-Google SWE](https://www.youtube.com/watch?v=Lp8oITg0MiI) — Jordan has no life, 28:13 (EN)

**Связанные темы:** [Выбор лидера](leader-election.md) · [Плановые задачи (cron)](../03-messaging-and-async/cron-jobs.md) · [Идемпотентность](../02-reliability-and-resilience/idempotency.md) · [Расхождение часов](../09-networking-and-protocols/clock-skew.md)

---

← [Пессимистичная блокировка](pessimistic-locking.md) · [Параллельность и память](README.md) · [Выбор лидера](leader-election.md) →
