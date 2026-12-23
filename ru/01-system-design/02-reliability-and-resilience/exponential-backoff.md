[Azərbaycanca](../../../az/01-system-design/02-reliability-and-resilience/exponential-backoff.md) · [English](../../../en/01-system-design/02-reliability-and-resilience/exponential-backoff.md) · **Русский**

# Экспоненциальная задержка (Exponential backoff)

> С каждой неудачей ждать дольше и добавлять случайную часть.

## Простыми словами

Если жать кнопку лифта каждую секунду, он не приедет быстрее. Вы ждёте 1 секунду, потом 2, потом 4. А чтобы 100 человек не бросились к двери разом, каждый выбирает чуть разное время — это jitter.

## Как это работает

1. Пауза каждый раз удваивается: 0,5 → 1 → 2 → 4 секунды.
2. Есть потолок, например 30 секунд.
3. Случайная часть (jitter) разносит клиентов во времени.
4. Если сервер прислал `Retry-After`, главное — он.

### Пример кода

```ts
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function withBackoff<T>(fn: () => Promise<T>, tries = 4) {
  for (let i = 0; ; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === tries - 1 || !isTemporary(err)) throw err;
      const ceiling = Math.min(30_000, 500 * 2 ** i); // 0.5s, 1s, 2s ... max 30s
      await sleep(Math.random() * ceiling);           // full jitter
    }
  }
}
```

## Реальный сценарий

Сервер мобильного приложения лежит минуту. 20 000 телефонов повторяют каждую секунду, и при запуске 20 000 запросов приходят разом — он снова падает. С jitter те же запросы растягиваются на 30 секунд, и сервер спокойно поднимается.

## Когда это нужно

- **Нужно:** много клиентов повторяют запросы к одному сервису
- **Пока не нужно:** пользователь нажал кнопку и ждёт: лучше один быстрый повтор.

## Где здесь ошибается ИИ

- Увеличивает паузу, но без jitter: все снова приходят вместе.
- Не ставит потолок, и 10-я попытка будет через часы.
- Молча повторяет 2 минуты, пока человек ждёт.

## Чек-лист

- [ ] В паузе есть случайная часть
- [ ] Заданы потолок и число попыток
- [ ] Весь проект использует одну функцию

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Exponential backoff" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find retry loops with a fixed or zero delay, no random part or no ceiling
2. PLAN (wait for my approval): propose one shared helper with base, factor, ceiling, jitter and Retry-After support
3. TEST: simulate 1,000 clients failing at the same second and show that their retries spread out

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Every engineer should know this (retries with jitter)](https://www.youtube.com/watch?v=yGO4Igb45V0) — Software Developer Diaries, 9:20 (EN)

**Связанные темы:** [Повторные попытки](retries.md) · [Ограничение запросов](../01-traffic-and-scalability/rate-limiting.md) · [Предохранитель](circuit-breakers.md)

---

← [Повторные попытки](retries.md) · [Надёжность и устойчивость](README.md) · [Идемпотентность](idempotency.md) →
