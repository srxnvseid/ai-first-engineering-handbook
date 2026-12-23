[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/message-queues.md) · [English](../../../en/01-system-design/03-messaging-and-async/message-queues.md) · **Русский**

# Очереди сообщений (Message queues)

> Список, где задачи ждут по порядку, а воркеры берут их по одной.

## Простыми словами

В ресторане официант пишет заказ на листке и вешает на кухне. Он не стоит и не ждёт, пока еда приготовится. Повар берёт листки по порядку. Очередь — это та самая доска.

## Как это работает

1. Приложение пишет задачу в очередь и сразу отвечает `202 Accepted`.
2. Воркер берёт её и подтверждает (ack), когда закончил.
3. Если воркер упал на полпути, подтверждения нет, и задача уходит другому.
4. Значит, задача может прийти дважды: работа должна быть идемпотентной.

```mermaid
flowchart LR
U[Загрузка] --> A[API: 202]
A --> Q[[Queue]]
Q --> W1[Worker 1]
Q --> W2[Worker 2]
W1 & W2 --> D[(Результат)]
```

### Пример кода

```ts
// Cloudflare Queues: the API answers at once, the worker does the slow part
export default {
  async fetch(req: Request, env: Env) {
    const { fileId } = await req.json<{ fileId: string }>();
    await env.JOBS.send({ fileId });
    return Response.json({ status: "queued", fileId }, { status: 202 });
  },
  async queue(batch: MessageBatch<{ fileId: string }>, env: Env) {
    for (const msg of batch.messages) {
      try {
        await summarise(msg.body.fileId, env); // must be safe to run twice
        msg.ack();
      } catch {
        msg.retry({ delaySeconds: 30 });
      }
    }
  },
};
```

## Реальный сценарий

Пользователь загружает договор на 80 страниц, ИИ-конспект занимает 90 секунд. Внутри запроса сервер обрывает его на 60-й секунде, и человек видит ошибку. С очередью сайт отвечает «принято» за 100 мс, а по готовности шлёт уведомление.

## Когда это нужно

- **Нужно:** работа длится больше 2–3 секунд или нагрузка идёт волнами
- **Пока не нужно:** результат нужен прямо сейчас и считается быстро.

## Где здесь ошибается ИИ

- Не учитывает, что сообщение может прийти дважды.
- Кладёт в очередь весь файл вместо ID.
- Предлагает Kafka для маленького проекта: хватит таблицы Postgres, Cloudflare Queues или Inngest.

## Чек-лист

- [ ] Повторная обработка сообщения не вредит
- [ ] В сообщении ID, а не сам файл
- [ ] Длина очереди под наблюдением

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Message queues" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find slow work done inside user requests (email, AI, files, reports) and existing queue consumers that are not safe to run twice
2. PLAN (wait for my approval): choose the queue, message shape, retry count, visibility time and how the user sees progress
3. TEST: kill a worker in the middle of a job and expect it to finish once on another worker

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Микросервисы на пальцах. Брокеры, Kafka, RabbitMq, EventSourcing.](https://www.youtube.com/watch?v=lEGFm474LKI) — Максим Иглин | Backend, 12:32 (RU)
- ▶ [What is a MESSAGE QUEUE and Where is it used?](https://www.youtube.com/watch?v=oUJbuFMyBDk) — Gaurav Sen, 9:59 (EN)

**Связанные темы:** [Очередь недоставленных сообщений](dead-letter-queues.md) · [Идемпотентность](../02-reliability-and-resilience/idempotency.md) · [Обратное давление](../01-traffic-and-scalability/backpressure.md) · [Pub/Sub (публикация и подписка)](pub-sub.md)

---

[Сообщения и асинхронность](README.md) · [Pub/Sub (публикация и подписка)](pub-sub.md) →
