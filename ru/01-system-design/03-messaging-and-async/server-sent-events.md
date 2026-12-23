[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/server-sent-events.md) · [English](../../../en/01-system-design/03-messaging-and-async/server-sent-events.md) · **Русский**

# События от сервера (SSE) (Server-sent events (SSE))

> Сервер шлёт браузеру серию обновлений по одному открытому соединению.

## Простыми словами

Как комментатор матча: он говорит, вы слушаете. Чтобы задать вопрос, звоните отдельно.

## Как это работает

1. Браузер открывает обычный HTTP-запрос.
2. Сервер пишет частями в формате `text/event-stream`.
3. При обрыве объект `EventSource` в браузере переподключается сам.
4. Так ответы ChatGPT и Claude появляются слово за словом.

### Пример кода

```ts
// Stream an AI answer to the browser piece by piece
export async function POST(req: Request) {
  const { question } = await req.json();
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      for await (const text of askModel(question, { signal: req.signal })) {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
      }
      controller.enqueue(encoder.encode("event: done\ndata: {}\n\n"));
      controller.close();
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache" },
  });
}
```

## Реальный сценарий

Ответ ИИ занимает 12 секунд. Человек смотрит на пустой экран и уходит на пятой. С SSE первое слово видно через 0,6 секунды: общее время то же, но пользователь уже читает.

## Когда это нужно

- **Нужно:** для ответов ИИ, индикатора прогресса, живых цен
- **Пока не нужно:** пользователь тоже часто пишет: берите WebSocket.

## Где здесь ошибается ИИ

- Забывает, что Nginx копит ответ и отдаёт разом (нужен `X-Accel-Buffering: no`).
- Не останавливает модель при закрытии страницы, и вы платите за токены.
- Прячет ошибку в середине потока.

## Чек-лист

- [ ] Отмена останавливает и вызов модели
- [ ] Есть отдельные события конца и ошибки
- [ ] Буферизация прокси выключена

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Server-sent events (SSE)" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find responses that make users wait for the full result, and streams with no cancel, error event or proxy settings
2. PLAN (wait for my approval): design the event names, end and error events, reconnect ID and buffering settings
3. TEST: close the tab halfway and check that the server and the model call both stop

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Server-Sent Events Crash Course](https://www.youtube.com/watch?v=4HlNv1qpZFY) — Hussein Nasser, 29:48 (EN)

**Связанные темы:** [WebSocket](websockets.md) · [Длинный опрос](long-polling.md) · [Потоковый ответ](../../03-ai-systems/streaming-ux.md)

---

← [Длинный опрос](long-polling.md) · [Сообщения и асинхронность](README.md) · [Плановые задачи (cron)](cron-jobs.md) →
