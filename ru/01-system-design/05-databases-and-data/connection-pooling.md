[Azərbaycanca](../../../az/01-system-design/05-databases-and-data/connection-pooling.md) · [English](../../../en/01-system-design/05-databases-and-data/connection-pooling.md) · **Русский**

# Пул соединений (Connection pooling)

> Держать готовые соединения с базой и использовать их повторно, а не открывать каждый раз новые.

## Простыми словами

В отеле 20 полотенец, их стирают и выдают снова. Покупать новое каждому гостю — склад переполнится. Пул — это те 20 полотенец.

## Как это работает

1. В Postgres каждое соединение занимает память, а их число ограничено (на маленьком сервере около 60–100).
2. Пул держит несколько открытыми.
3. Запрос берёт соединение, работает и возвращает.
4. В serverless это делает отдельный посредник: PgBouncer, Supavisor, Hyperdrive.

```mermaid
flowchart LR
F1[Function 1] & F2[Function 2] & F3[Function 500] --> P[Pooler: 20]
P --> D[(Postgres)]
```

## Реальный сценарий

Сайт на Next.js работает на serverless. После рекламы стартуют 500 функций, каждая хочет своё соединение — ошибка `too many connections`. Сменить адрес на порт пула (6543 в Supabase) — дело минуты.

## Когда это нужно

- **Нужно:** serverless, несколько серверов или много воркеров
- **Пока не нужно:** один сервер с пулом самой библиотеки.

## Где здесь ошибается ИИ

- Создаёт нового клиента базы на каждый запрос.
- В режиме transaction использует возможности сессии (`LISTEN`, сессионные блокировки).
- При ошибке лимита увеличивает пул, хотя причина — невозвращённые соединения.

## Чек-лист

- [ ] Число серверов × размер пула меньше лимита базы
- [ ] Serverless-код подключается к пулу
- [ ] У ожидания соединения есть предел

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Connection pooling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): count maximum connections, pool size per instance and maximum instances, and find code that creates a client per request or never releases it
2. PLAN (wait for my approval): choose pooler mode, pool size and timeouts so that instances x pool stays below the database limit
3. TEST: open twice the expected users and expect waiting, not "too many connections"

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [DEV2-12. 07. Пул соединений](https://www.youtube.com/watch?v=r3jBnu-j_8E) — Postgres Professional, 40:48 (RU)
- ▶ [Connection Pooling in PostgresSQL with NodeJS (Performance Numbers)](https://www.youtube.com/watch?v=GTeCtIoV2Tw) — Hussein Nasser, 12:01 (EN)

**Связанные темы:** [Ограничения serverless](../10-cost-and-serverless/serverless-limits.md) · [Таймауты](../02-reliability-and-resilience/timeouts.md) · [Автомасштабирование](../01-traffic-and-scalability/autoscaling.md)

---

← [Оптимизация запросов](query-optimization.md) · [Базы данных](README.md) · [Реплики для чтения](read-replicas.md) →
