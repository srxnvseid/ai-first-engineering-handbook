[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/rate-limiting.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/rate-limiting.md) · **Русский**

# Ограничение запросов (Rate limiting)

> Ограничение числа запросов, которые один пользователь может отправить за период.

## Простыми словами

Представьте охранника на входе в клуб: войти может каждый, но не больше 20 человек в минуту. Остальные немного ждут. Внутри нет давки, и один человек не занимает весь зал.

## Как это работает

1. Каждый запрос привязывается к личности: ID аккаунта, API-ключ или IP.
2. В общем хранилище (обычно Redis) растёт счётчик.
3. Если лимит превышен, сервер возвращает `429 Too Many Requests` и пишет в `Retry-After`, сколько ждать.
4. Популярные методы: фиксированное окно (просто), скользящее окно (честнее), token bucket (разрешает короткие всплески).

```mermaid
flowchart LR
U[Пользователь] --> L{ Лимит исчерпан? }
L -->|нет| A[API]
L -->|да| E[429 + Retry-After]
```

### Пример кода

```ts
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const limiter = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(20, "1 m"), // 20 requests per minute
});

export async function POST(req: Request) {
  const userId = await requireUser(req);        // limit by user, not only by IP
  const { success, reset } = await limiter.limit(`chat:${userId}`);
  if (!success) {
    const wait = Math.ceil((reset - Date.now()) / 1000);
    return new Response("Too many requests", { status: 429, headers: { "Retry-After": String(wait) } });
  }
  return answer(req);
}
```

## Реальный сценарий

У вас сайт объявлений, и при регистрации уходит SMS с кодом. Кто-то пишет скрипт и за ночь запрашивает 10 000 кодов. При цене около 0,05 AZN за SMS утром вы беднее на 500 AZN. С лимитом 3 кода в час на номер и 10 на IP потери — несколько копеек.

## Когда это нужно

- **Нужно:** с первого дня для входа, OTP, поиска, загрузки файлов и каждого платного вызова LLM
- **Пока не нужно:** во внутреннем инструменте только для вас.

## Где здесь ошибается ИИ

- Хранит счётчик в памяти сервера (`Map`). Второй сервер или перезапуск serverless-функции обнуляет лимит.
- Смотрит только на IP. Сотни людей за одним офисом или мобильным оператором имеют общий IP.
- Для LLM ограничивает запросы, но не токены. Один огромный запрос бывает дороже сотни маленьких.

## Чек-лист

- [ ] У входа, OTP и ИИ-маршрутов есть лимиты
- [ ] Счётчик общий для всех серверов
- [ ] Ответ 429 содержит `Retry-After`
- [ ] У каждого пользователя есть дневной бюджет токенов

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Rate limiting" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every public endpoint, login, OTP and LLM call with no limit; find counters kept in process memory; check that limits are per user and not only per IP
2. PLAN (wait for my approval): choose limits per route, a shared store such as Redis, the 429 response with Retry-After, and a daily token budget per user
3. TEST: send limit + 1 requests and expect exactly one 429, repeat with two app instances, and check that the counter resets

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Rate Limiting на Python: ограничение запросов и алгоритм Token Bucket](https://www.youtube.com/watch?v=-mm9ttnVu6M) — DreamTeam Development, 6:25 (RU)
- ▶ [Rate Limiter System Design: Token Bucket, Leaky Bucket, Scaling](https://www.youtube.com/watch?v=YXkOdWBwqaA) — ByteByteGo, 7:46 (EN)

**Связанные темы:** [API-шлюз](api-gateways.md) · [Обратное давление](backpressure.md) · [Защита от DDoS](../08-security/ddos-protection.md) · [Оптимизация расходов](../10-cost-and-serverless/cost-optimization.md)

---

[Трафик и масштабирование](README.md) · [Кэширование](caching.md) →
