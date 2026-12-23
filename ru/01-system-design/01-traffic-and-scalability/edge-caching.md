[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/edge-caching.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/edge-caching.md) · **Русский**

# Кэширование на edge (Edge caching)

> Хранение рядом с пользователем не только файлов, но и готовых ответов API и страниц.

## Простыми словами

CDN продаёт готовый хлеб в магазине. Edge — маленькая кухня внутри магазина: простое блюдо готовит на месте, не обращаясь на завод.

## Как это работает

1. Небольшой код (Worker, Edge Function) работает в сотнях городов.
2. Пришёл запрос — он проверяет ключ кэша: URL, язык, страну.
3. Есть ответ — отдаёт, нет — берёт у основного сервера и сохраняет.
4. `stale-while-revalidate` сразу показывает старый ответ, а новый приносит в фоне.

### Пример кода

```ts
// Cloudflare Worker: cache a public API answer close to the user for 60 seconds
export default {
  async fetch(req: Request, env: Env, ctx: ExecutionContext) {
    const cache = caches.default;
    const hit = await cache.match(req);
    if (hit) return hit;

    const res = await fetch(`${env.API}/products`);
    const copy = new Response(res.body, res);
    copy.headers.set("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
    ctx.waitUntil(cache.put(req, copy.clone()));
    return copy;
  },
};
```

## Реальный сценарий

API «последние новости» стоит во Франкфурте и из Баку отвечает 180 мс. Ответ одинаков для всех и меняется раз в минуту. Worker хранит его 60 секунд: пользователь получает за 20 мс, а сервер видит несколько запросов в минуту вместо тысяч.

## Когда это нужно

- **Нужно:** ответ одинаков для многих и важна скорость
- **Пока не нужно:** ответ у каждого свой и нужно много обращений к базе: держите код рядом с базой.

## Где здесь ошибается ИИ

- Делает из edge-функции пять запросов подряд к далёкой базе. Каждый летит через океан, и выходит медленнее.
- Не добавляет язык в ключ кэша, и русскоязычный видит азербайджанскую страницу.
- Берёт библиотеку только для Node.js, которая на edge не работает.

## Чек-лист

- [ ] В ключе кэша учтены язык и страна
- [ ] Код с частыми обращениями к базе работает в её регионе
- [ ] Записано, насколько старым может быть ответ

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Edge caching" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find public API answers and pages recomputed for every visitor, and responses that vary by cookie, language or country
2. PLAN (wait for my approval): choose what runs at the edge, the cache key, and stale-while-revalidate times
3. TEST: compare response time from two regions before and after, and check that two languages never share a cache entry

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Cloudflare Workers Explained](https://www.youtube.com/watch?v=WDhruDqb5nM) — Cloudflare Developers, 5:23 (EN)

**Связанные темы:** [CDN (сеть доставки контента)](cdn.md) · [Кэширование](caching.md) · [Холодный старт](../10-cost-and-serverless/cold-starts.md) · [Задержка](../09-networking-and-protocols/latency.md)

---

← [CDN (сеть доставки контента)](cdn.md) · [Трафик и масштабирование](README.md) · [Инвалидация кэша](cache-invalidation.md) →
