[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/clock-skew.md) · [English](../../../en/01-system-design/09-networking-and-protocols/clock-skew.md) · **Русский**

# Расхождение часов (Clock skew)

> Часы компьютеров расходятся, и это вызывает ошибки.

## Простыми словами

У двух друзей часы расходятся на 5 минут. Если каждый ответит «кто пришёл первым?» по своим, спор не закончится.

## Как это работает

1. Часы каждой машины немного уходят, NTP их правит, но не идеально.
2. Часы на телефоне пользователя могут быть совсем неверны.
3. Если важен порядок, доверяйте номеру (`id`, `version`), а не часам.
4. Время хранят в UTC, а на экране переводят в местное.

### Пример кода

```sql
-- one clock for everybody: the database writes the time, in UTC
create table messages (
  id         bigint generated always as identity primary key,  -- order comes from here
  body       text not null,
  created_at timestamptz not null default now()
);
```

## Реальный сценарий

Скидка «до 31 декабря 23:59», проверка на телефоне. Люди переводят часы назад и получают скидку в январе. Проверять нужно на сервере, по бакинскому времени (`Asia/Baku`).

## Когда это нужно

- **Нужно:** время пишут несколько устройств или серверов
- **Пока не нужно:** время только показывают.

## Где здесь ошибается ИИ

- Определяет порядок событий через `Date.now()`.
- Берёт `timestamp` без пояса вместо `timestamptz`.
- Измеряет длительность настенными часами: переведут назад — получится минус.

## Чек-лист

- [ ] Время пишет сервер или база
- [ ] Все столбцы — `timestamptz`
- [ ] При проверке токена есть небольшой допуск

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Clock skew" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find logic that compares times from different machines or from the user's device (ordering, expiry, discounts, tokens, locks) and columns without a time zone
2. PLAN (wait for my approval): propose server or database time in UTC, version numbers for order and a small tolerance for tokens
3. TEST: shift one machine's clock by five minutes in a test environment and check order, expiry and login

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Clock Synchronisation – Distributed Systems – Lec-49 – Bhanu Priya](https://www.youtube.com/watch?v=aiJTAqu4gxs) — Education 4u, 7:34 (EN)

**Связанные темы:** [Оптимистичная блокировка](../04-concurrency-and-memory/optimistic-locking.md) · [Распределённые блокировки](../04-concurrency-and-memory/distributed-locks.md) · [JWT и ротация токенов](../08-security/jwt-rotation.md)

---

← [Разделение сети](network-partitions.md) · [Сети и протоколы](README.md) · [Задержка](latency.md) →
