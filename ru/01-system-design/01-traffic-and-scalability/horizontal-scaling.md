[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/horizontal-scaling.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/horizontal-scaling.md) · **Русский**

# Горизонтальное масштабирование (Horizontal scaling)

> Несколько серверов, делающих одну работу, вместо одного мощного.

## Простыми словами

Один мастер делает ремонт за 10 дней. Ускорить его в десять раз нельзя, но можно нанять пятерых. Условие: работу можно разделить, и у всех один план.

## Как это работает

1. Ни один сервер не хранит важных данных у себя (stateless), все читают общее хранилище.
2. Впереди стоит балансировщик.
3. Нужна мощность — добавляется ещё одна копия.
4. Один сломался — остальные работают.

```mermaid
flowchart TB
subgraph S[Stateless]
A1[App 1]
A2[App 2]
A3[App 3]
end
S --> R[(Redis: сессии)]
S --> D[(Postgres: данные)]
S --> F[(R2 / S3: файлы)]
```

## Реальный сценарий

Чат держит 8 000 открытых соединений на одном сервере, это предел. Добавляют второй, но пользователь на сервере A не видит сообщений с сервера B. Когда сообщения идут через Redis Pub/Sub, число серверов можно увеличивать свободно.

## Когда это нужно

- **Нужно:** одному серверу не хватает мощности или его падение не должно останавливать сайт
- **Пока не нужно:** сервер занят на 20%: сначала исправьте медленные запросы.

## Где здесь ошибается ИИ

- Запускает cron внутри приложения. При 3 серверах письмо уходит 3 раза.
- Выполняет миграции при старте каждого сервера, и они мешают друг другу.
- Размножает приложение, хотя узкое место — база.

## Чек-лист

- [ ] С двумя копиями работают вход, загрузка и уведомления
- [ ] Плановые задачи выполняются только в одном месте
- [ ] Вы измерили, где узкое место: в приложении или в базе

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Horizontal scaling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find anything that breaks with two instances: memory sessions, local files, in-process timers, WebSocket rooms, startup migrations
2. PLAN (wait for my approval): decide where each piece of state moves and in which order
3. TEST: run two instances locally behind a proxy and walk through login, upload and a scheduled job

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [🚀Собираем масштабируемую архитектуру веб-приложения. Горизонтальное и вертикальное масштабирование](https://www.youtube.com/watch?v=kclYmb47LTg) — Диджитализируй!, 47:45 (RU)
- ▶ [System Design BASICS: Horizontal vs. Vertical Scaling](https://www.youtube.com/watch?v=xpDnVSmNFX0) — Gaurav Sen, 7:56 (EN)

**Связанные темы:** [Вертикальное масштабирование](vertical-scaling.md) · [Балансировка нагрузки](load-balancing.md) · [Реплики для чтения](../05-databases-and-data/read-replicas.md) · [Шардирование](../05-databases-and-data/sharding.md)

---

← [Автомасштабирование](autoscaling.md) · [Трафик и масштабирование](README.md) · [Вертикальное масштабирование](vertical-scaling.md) →
