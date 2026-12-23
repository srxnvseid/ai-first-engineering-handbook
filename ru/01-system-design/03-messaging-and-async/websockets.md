[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/websockets.md) · [English](../../../en/01-system-design/03-messaging-and-async/websockets.md) · **Русский**

# WebSocket (WebSockets)

> Постоянно открытое соединение между браузером и сервером, где любая сторона может писать когда угодно.

## Простыми словами

Обычный запрос — это письмо: написали и ждёте ответа. WebSocket — телефонный звонок: линия открыта, говорит кто хочет.

## Как это работает

1. Браузер начинает с обычного запроса и «повышает» соединение (upgrade).
2. Оно остаётся открытым, обе стороны шлют небольшие сообщения.
3. Если линия оборвалась, клиент должен переподключиться и запросить пропущенное.
4. При нескольких серверах между ними нужен Pub/Sub.

```mermaid
sequenceDiagram
participant A as Айсель
participant S as Server
participant B as Камран
A->>S: подключение (один раз)
B->>S: подключение (один раз)
A->>S: Привет
S->>B: Привет
B->>S: Как дела?
S->>A: Как дела?
```

## Реальный сценарий

Чат поддержки каждые 2 секунды спрашивает «есть новое?». 5 000 пользователей — это 2 500 пустых запросов в секунду. С WebSocket открыто 5 000 линий и идут только настоящие сообщения. Готовое решение дают Supabase Realtime, Cloudflare Durable Objects, Ably и Pusher.

## Когда это нужно

- **Нужно:** обе стороны пишут часто: чат, игра, совместное редактирование
- **Пока не нужно:** данные идут только от сервера: SSE проще.

## Где здесь ошибается ИИ

- Не пишет переподключение и получение пропущенного.
- Открывает соединение в обычной serverless-функции, а она закрывается через несколько минут.
- Проверяет права только при подключении, но не при входе в комнату.

## Чек-лист

- [ ] Есть переподключение и получение пропущенного
- [ ] Heartbeat закрывает мёртвые соединения
- [ ] Права проверяются для каждой комнаты

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "WebSockets" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find live features, how they reconnect, how they authenticate, and what happens with two servers
2. PLAN (wait for my approval): choose WebSocket, SSE or polling per feature, plus heartbeat, reconnect with backoff and missed message recovery
3. TEST: cut the network for 30 seconds, reconnect and check that no message is lost or doubled

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Основы WebSocket: что это и как это работает!](https://www.youtube.com/watch?v=9pjmpipo7xc) — QA Tech, 10:51 (RU)
- ▶ [WebSockets in 100 Seconds & Beyond with Socket.io](https://www.youtube.com/watch?v=1BfCnjr_Vjg) — Fireship, 8:31 (EN)

**Связанные темы:** [События от сервера (SSE)](server-sent-events.md) · [Длинный опрос](long-polling.md) · [Pub/Sub (публикация и подписка)](pub-sub.md) · [Горизонтальное масштабирование](../01-traffic-and-scalability/horizontal-scaling.md)

---

← [Вебхуки](webhooks.md) · [Сообщения и асинхронность](README.md) · [Длинный опрос](long-polling.md) →
