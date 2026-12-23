[Azərbaycanca](../../../az/01-system-design/04-concurrency-and-memory/thread-safety.md) · [English](../../../en/01-system-design/04-concurrency-and-memory/thread-safety.md) · **Русский**

# Потокобезопасность (Thread safety)

> Код остаётся верным, когда его одновременно используют несколько запросов или потоков.

## Простыми словами

Одна доска, и два учителя одновременно пишут разные уроки. Ученики видят кашу. Либо каждому своя доска, либо по очереди.

## Как это работает

1. Один процесс сервера обслуживает сотни запросов одновременно.
2. Переменная уровня модуля общая для всех.
3. Безопасно: свои данные у каждого запроса, неизменяемые значения, блокировка при необходимости.
4. В Python и Java есть и настоящие потоки: менять общий список нужно под блокировкой.

### Пример кода

```ts
// Wrong: one variable shared by every request on this server
let currentUser: User;                       // user A can be replaced by user B

// Right: each request carries its own data
import { AsyncLocalStorage } from "node:async_hooks";
const ctx = new AsyncLocalStorage<{ user: User }>();

app.use((req, _res, next) => ctx.run({ user: req.user }, next));
const me = () => ctx.getStore()!.user;       // always the right user
```

## Реальный сценарий

В коде от ИИ `currentUser` лежит в начале файла. С одним пользователем всё отлично. Двое вошли одновременно, и один видит профиль другого. Это ещё и утечка личных данных.

## Когда это нужно

- **Нужно:** если на сервере есть любая общая переменная
- **Пока не нужно:** короткий скрипт, который работает один.

## Где здесь ошибается ИИ

- Хранит данные пользователя в глобальной переменной.
- Делает кэш в серверном компоненте или Worker общим для всех.
- Считает, что GIL в Python защищает от всего.

## Чек-лист

- [ ] В глобальных переменных нет данных пользователей
- [ ] В ключе общего кэша есть ID пользователя
- [ ] Есть параллельный тест с двумя пользователями

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Thread safety" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find global or module-level variables, singletons and caches that hold request or user data, and libraries used from many threads that are not safe for it
2. PLAN (wait for my approval): propose request-scoped data, immutable values or a lock for each
3. TEST: send mixed requests from two users in parallel and check that no answer contains the other user's data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Thread Safety in Java](https://www.youtube.com/watch?v=px4W-HXRWKk) — Telusko, 9:13 (EN)

**Связанные темы:** [Состояние гонки](race-conditions.md) · [Утечки памяти](memory-leaks.md) · [Горизонтальное масштабирование](../01-traffic-and-scalability/horizontal-scaling.md)

---

← [Взаимная блокировка](deadlocks.md) · [Параллельность и память](README.md) · [Утечки памяти](memory-leaks.md) →
