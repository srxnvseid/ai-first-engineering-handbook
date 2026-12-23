[Azərbaycanca](../../az/01-system-design/README.md) · [English](../../en/01-system-design/README.md) · **Русский**

# Системный дизайн

> 10 областей, 110 уроков: что ломается при росте приложения и как его защитить.

![Путь запроса](../../assets/request-journey.ru.svg)

| # | Область | На какой вопрос отвечает | Уроков |
| --- | --- | --- | --- |
| 1 | [Трафик и масштабирование](01-traffic-and-scalability/README.md) | Что помогает приложению не тормозить и не падать, когда пользователей становится больше. | 12 |
| 2 | [Надёжность и устойчивость](02-reliability-and-resilience/README.md) | Правила, благодаря которым система не падает целиком, когда ломается одна часть. | 12 |
| 3 | [Сообщения и асинхронность](03-messaging-and-async/README.md) | Делать тяжёлую работу в фоне, не заставляя ждать, и передавать новости между сервисами. | 11 |
| 4 | [Параллельность и память](04-concurrency-and-memory/README.md) | Одновременные действия не должны портить друг друга, а память не должна заканчиваться. | 9 |
| 5 | [Базы данных](05-databases-and-data/README.md) | Быстро читать данные, не терять их и менять таблицы без остановки сайта. | 11 |
| 6 | [Развёртывание и CI/CD](06-deployment-and-cicd/README.md) | Безопасно доставить код пользователям и за минуты отменить ошибку. | 14 |
| 7 | [Наблюдаемость и эксплуатация](07-observability-and-operations/README.md) | Видеть, что происходит в живой системе, и спокойно, по правилам отвечать на проблемы. | 12 |
| 8 | [Безопасность](08-security/README.md) | Привычки, которые защищают данные пользователей, ваши деньги и ваше имя. | 14 |
| 9 | [Сети и протоколы](09-networking-and-protocols/README.md) | Как данные идут по сети, почему опаздывают и как системы понимают друг друга. | 12 |
| 10 | [Расходы и serverless](10-cost-and-serverless/README.md) | Понимать, за что вы платите в облаке, и знать границы serverless. | 3 |

## С чего начать?

Не нужно читать всё подряд. Сначала 12 уроков, нужных любому приложению:

1. [Индексы](05-databases-and-data/database-indexing.md) · [Миграции](05-databases-and-data/database-migrations.md) · [Бэкапы](02-reliability-and-resilience/backups.md)
2. [Secrets](08-security/secrets-management.md) · [SQL injection](08-security/sql-injection.md) · [Rate limiting](01-traffic-and-scalability/rate-limiting.md)
3. [Таймауты](02-reliability-and-resilience/timeouts.md) · [Повторы](02-reliability-and-resilience/retries.md) · [Идемпотентность](02-reliability-and-resilience/idempotency.md)
4. [Логи](07-observability-and-operations/logging.md) · [Откат](06-deployment-and-cicd/rollbacks.md) · [Состояние гонки](04-concurrency-and-memory/race-conditions.md)

## Промпт аудита всего проекта

```text
Act as a senior engineer who joins this project today. Change nothing.
Read the code and answer for each area: traffic, reliability, messaging, concurrency, data, deployment,
observability, security, networking, cost.
Give a table: area, current state in one line, the biggest risk, proof (file:line), effort (S/M/L).
Then list the 5 fixes to do first, ordered by (damage x probability) / effort, and say what can wait until 10x more users.
Write "not found" where you have no proof. Reply in Russian.
```

- ▶ [Первая часть гайда по System Design (все IT направления) / Пройти интервью на Middle+](https://www.youtube.com/watch?v=PgC7LzIG29k) — Антон Назаров I Осознанная Меркантильность, 1:25:05 (RU)
- ▶ [System Design Concepts Course and Interview Prep](https://www.youtube.com/watch?v=F2FmTdLtb_4) — freeCodeCamp.org, 53:38 (EN)

---

[Главная](../../README.ru.md)
