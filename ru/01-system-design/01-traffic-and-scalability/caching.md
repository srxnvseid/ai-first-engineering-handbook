[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/caching.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/caching.md) · **Русский**

# Кэширование (Caching)

> Хранение результата рядом, чтобы не вычислять его каждый раз заново.

## Простыми словами

За сахаром к чаю вы не ходите каждый раз в магазин, а держите банку на кухне. Кэш — это та самая банка: результат берётся рядом, а не из базы. Минус в том, что содержимое банки может устареть.

## Как это работает

1. Приложение сначала смотрит в кэш. Если значение есть, сразу отдаёт его (cache hit).
2. Если нет (cache miss), читает базу и сохраняет результат со сроком жизни (TTL).
3. Когда срок истёк, запись исчезает, и следующий запрос приносит свежую.
4. Кэш бывает на разных уровнях: браузер, CDN, Redis, память самого приложения.

```mermaid
sequenceDiagram
participant A as App
participant R as Redis
participant D as Database
A->>R: get product:42
R-->>A: нет
A->>D: SELECT ...
D-->>A: строка
A->>R: set product:42 (TTL 5 min)
Note over A,R: Следующие запросы не идут в базу
```

### Пример кода

```ts
async function getProduct(id: string) {
  const key = `product:${id}`;
  const hit = await redis.get<Product>(key);
  if (hit) return hit;

  const product = await db.product.findUnique({ where: { id } });
  const ttl = 300 + Math.floor(Math.random() * 60); // jitter: keys do not expire together
  await redis.set(key, product, { ex: ttl });
  return product;
}
```

## Реальный сценарий

Главная страница магазина делает 8 SQL-запросов за визит и открывается 600 мс. В день распродажи её открывают 5 000 человек в минуту, это 40 000 запросов. Кэш списка товаров на 60 секунд снижает их примерно до 8 в минуту, а страница открывается за 40 мс.

## Когда это нужно

- **Нужно:** одни и те же данные часто читают, редко меняют, и отставание в несколько секунд допустимо
- **Пока не нужно:** данные каждый раз разные или должны быть точными: баланс, остаток на складе.

## Где здесь ошибается ИИ

- Не добавляет ID пользователя в ключ, и чужие заказы видны другому человеку.
- Не ставит TTL, и кэш растёт месяцами.
- Даёт всем ключам одинаковый срок, они истекают вместе, и удар принимает база.

## Чек-лист

- [ ] У каждого ключа есть TTL
- [ ] В ключах личных данных есть ID пользователя
- [ ] Если Redis недоступен, приложение читает базу и работает дальше
- [ ] Вы видите долю попаданий

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Caching" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find slow or repeated reads, caches with no expiry or size limit, and keys that miss the user or tenant ID
2. PLAN (wait for my approval): choose what to cache, the TTL with jitter, and how one request at a time refills a hot key
3. TEST: expire a hot key under 100 parallel requests and expect one database query, and check that user B never sees user A's data

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Кэширование для собеседований по System Design](https://www.youtube.com/watch?v=H1sr4BuOatI) — NowInterview, 35:09 (RU)
- ▶ [Cache Systems Every Developer Should Know](https://www.youtube.com/watch?v=dGAgxozNWFE) — ByteByteGo, 5:48 (EN)

**Связанные темы:** [Инвалидация кэша](cache-invalidation.md) · [CDN (сеть доставки контента)](cdn.md) · [Кэширование на edge](edge-caching.md) · [Кэш промпта и цена ИИ](../../03-ai-systems/prompt-caching-and-cost.md)

---

← [Ограничение запросов](rate-limiting.md) · [Трафик и масштабирование](README.md) · [Балансировка нагрузки](load-balancing.md) →
