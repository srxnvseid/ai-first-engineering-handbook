[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/tail-latency.md) · [English](../../../en/01-system-design/09-networking-and-protocols/tail-latency.md) · **Русский**

# Хвостовая задержка (Tail latency)

> В запросе из многих частей все ждут самую медленную.

## Простыми словами

Десять друзей встречаются в ресторане, и заказ не делают, пока не придут все. Девять вовремя, один в пробке. Стол движется с его скоростью.

## Как это работает

1. Один запрос делится на много частей.
2. Если каждая часть медленна раз из 100, то из запросов на 100 частей медленны около 63%.
3. **Крайний срок:** время вышло — показать готовые части.
4. **Запасной запрос (hedged):** первый опаздывает — спросить вторую копию и взять более быстрый ответ.

```mermaid
flowchart LR
Q[Поиск] --> S1[1: 20 ms] & S2[2: 25 ms] & S3[64: 1800 ms]
S1 & S2 & S3 --> R[Ответ: 1800 мс]
```

### Пример кода

```ts
// Hedged request: if the first copy is slow, ask a second one and take the winner.
// Use only for reads, and only for a few percent of requests.
async function hedged<T>(call: (s: AbortSignal) => Promise<T>, afterMs: number): Promise<T> {
  const stop = new AbortController();
  const first = call(stop.signal);
  const second = new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => call(stop.signal).then(resolve, reject), afterMs); // about p95
    first.then(() => clearTimeout(timer), () => {});
  });
  try {
    return await Promise.any([first, second]);
  } finally {
    stop.abort();
  }
}
```

## Реальный сценарий

ИИ-агент ищет ответ сразу в 8 источниках. Один часто думает 15 секунд. Ответ через 4 секунды по 7 источникам с пометкой «один источник не ответил» экономит человеку 11 секунд.

## Когда это нужно

- **Нужно:** запрос собирает ответы многих частей
- **Пока не нужно:** он идёт в одну базу: важнее индексы и правка запроса.

## Где здесь ошибается ИИ

- Применяет запасные запросы и к записи: получаются два платежа.
- Сразу шлёт вторую копию каждого запроса и удваивает нагрузку.
- Смотрит на среднее и не видит проблемы.

## Чек-лист

- [ ] У каждой части есть крайний срок
- [ ] Пользователю сообщают о неполном ответе
- [ ] Запасные запросы только для чтения, их доля ограничена

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Tail latency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find requests that fan out to many services, shards or tools, and show how the slowest part decides the total
2. PLAN (wait for my approval): propose partial results after a deadline, a hedged read after p95 with a budget, or fewer parts
3. TEST: slow one part on purpose and compare p99 and extra load with and without the change

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Производительность в System Design: tail latency, throughput и масштабирование](https://www.youtube.com/watch?v=iyxd_wmWnVA) — Mikhail Savin | PHP Backend, 39:43 (RU)
- ▶ [Percentile Tail Latency Explained (95%, 99%) Monitor Backend performance with this metric](https://www.youtube.com/watch?v=3JdQOExKtUY) — Hussein Nasser, 6:15 (EN)

**Связанные темы:** [Задержка p99](p99-latency.md) · [Таймауты](../02-reliability-and-resilience/timeouts.md) · [Предохранитель](../02-reliability-and-resilience/circuit-breakers.md) · [Задержка](latency.md)

---

← [Задержка p99](p99-latency.md) · [Сети и протоколы](README.md) · [Версионирование API](api-versioning.md) →
