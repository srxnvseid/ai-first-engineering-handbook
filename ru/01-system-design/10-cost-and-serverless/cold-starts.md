[Azərbaycanca](../../../az/01-system-design/10-cost-and-serverless/cold-starts.md) · [English](../../../en/01-system-design/10-cost-and-serverless/cold-starts.md) · **Русский**

# Холодный старт (Cold starts)

> Функция, которой давно не пользовались, медленно запускается на первом запросе.

## Простыми словами

Холодный мотор: зимой машина едет не сразу, ей нужно прогреться. Потом всё быстро.

## Как это работает

1. Платформа гасит простаивающие копии.
2. Новый запрос поднимает среду, загружает код, подключается к базе.
3. Время зависит от размера пакета и работы при старте.
4. Cloudflare Workers используют лёгкие изоляты вместо контейнеров, поэтому там это время очень мало.

```mermaid
sequenceDiagram
participant U as Пользователь
participant F as Function
U->>F: первый запрос
Note over F: поднять среду + загрузить код + подключить базу
F-->>U: 1800 ms
U->>F: второй запрос
F-->>U: 60 ms
```

## Реальный сценарий

Ночью страница оплаты у первого клиента открывается 5 секунд. Причина: функция грузит и библиотеку PDF, хотя оплате она не нужна. Загрузка только при необходимости сокращает 5 секунд до 1,2 без доплаты.

## Когда это нужно

- **Нужно:** редко вызываемая функция, ответа которой ждёт человек
- **Пока не нужно:** с постоянным трафиком или фоновая.

## Где здесь ошибается ИИ

- Импортирует весь SDK в начале файла.
- Пишет cron-«будильник» каждые 5 минут: при всплеске не помогает.
- Предлагает всегда включённые копии для всего, и экономия исчезает.

## Чек-лист

- [ ] Холодный старт важных маршрутов измерен
- [ ] Тяжёлые библиотеки грузятся по необходимости
- [ ] Функция и база в одном регионе

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Cold starts" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure how often cold starts happen and what they consist of (package size, heavy imports, database connection, region)
2. PLAN (wait for my approval): propose lighter imports, lazy loading, a warm minimum copy only for critical routes, or another runtime
3. TEST: call the route after a long pause and in a sudden burst, and compare p99 and monthly cost

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Cold Starts Explained](https://www.youtube.com/watch?v=8redGjsBU9M) — The Coding Gopher, 11:06 (EN)

**Связанные темы:** [Ограничения serverless](serverless-limits.md) · [Кэширование на edge](../01-traffic-and-scalability/edge-caching.md) · [Пул соединений](../05-databases-and-data/connection-pooling.md) · [Задержка p99](../09-networking-and-protocols/p99-latency.md)

---

← [Оптимизация расходов](cost-optimization.md) · [Расходы и serverless](README.md) · [Ограничения serverless](serverless-limits.md) →
