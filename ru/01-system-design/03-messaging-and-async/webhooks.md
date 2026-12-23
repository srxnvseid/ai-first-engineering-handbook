[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/webhooks.md) · [English](../../../en/01-system-design/03-messaging-and-async/webhooks.md) · **Русский**

# Вебхуки (Webhooks)

> Другой сервис сам обращается к вашему адресу, когда что-то произошло.

## Простыми словами

Вы не звоните курьеру каждый час с вопросом «доставили?». Вы оставляете номер, и он звонит сам. Вебхук — это такой звонок.

## Как это работает

1. Вы даёте сервису адрес, например `/webhooks/payment`.
2. При событии он отправляет подписанный `POST`.
3. Вы проверяете подпись, сохраняете ID события и сразу отвечаете `200`.
4. Без `200` он пришлёт снова, то есть событие может прийти несколько раз.

```mermaid
sequenceDiagram
participant P as Платёжный сервис
participant S as Ваш сервер
P->>S: POST /webhooks (signature)
S->>S: проверить подпись, сохранить ID
S-->>P: 200
S->>S: сделать работу позже
```

### Пример кода

```ts
import { createHmac, timingSafeEqual } from "node:crypto";

export async function POST(req: Request) {
  const raw = await req.text();                         // the raw body, before JSON.parse
  const sent = Buffer.from(req.headers.get("x-signature") ?? "", "hex");
  const real = createHmac("sha256", process.env.WEBHOOK_SECRET!).update(raw).digest();
  if (sent.length !== real.length || !timingSafeEqual(sent, real)) {
    return new Response("Bad signature", { status: 401 });
  }
  const event = JSON.parse(raw);
  const isNew = await saveEventOnce(event.id, event);   // unique column on event.id
  if (isNew) await queue.send({ eventId: event.id });
  return new Response("ok");                            // answer fast, work later
}
```

## Реальный сценарий

После оплаты клиент возвращается на страницу «успешно», и вы открываете заказ прямо там. Кто-то набирает адрес вручную и получает заказ бесплатно. Правильно: заказ подтверждает только вебхук с проверенной подписью.

## Когда это нужно

- **Нужно:** для оплаты, GitHub, WhatsApp, форм: о внешнем событии нужно знать сразу
- **Пока не нужно:** у сервиса нет вебхуков: опрашивайте его регулярно (polling).

## Где здесь ошибается ИИ

- Не проверяет подпись, и любой, кто знает адрес, может сказать «оплачено».
- Сначала делает `JSON.parse`, потом считает подпись: она не совпадёт.
- Выполняет всю работу до ответа, время выходит, и событие приходит снова.

## Чек-лист

- [ ] Подпись проверяется по сырому телу
- [ ] ID события уникален
- [ ] Ежедневная сверка ловит потерянные события

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Webhooks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list webhook endpoints and check signature verification on the raw body, duplicate handling, response time and logging
2. PLAN (wait for my approval): propose verify, store, answer 200, then process in the background, plus a daily check against the provider
3. TEST: send a valid, a forged and a repeated event and expect 200, 401 and no second effect

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое Webhook и чем отличается от API?](https://www.youtube.com/watch?v=KhuZdeuF6kw) — Merion Academy, 4:07 (RU)
- ▶ [Top 3 Things You Should Know About Webhooks!](https://www.youtube.com/watch?v=x_jjhcDrISk) — ByteByteGo, 3:55 (EN)

**Связанные темы:** [Идемпотентность](../02-reliability-and-resilience/idempotency.md) · [Очереди сообщений](message-queues.md) · [Повторные попытки](../02-reliability-and-resilience/retries.md) · [Управление секретами](../08-security/secrets-management.md)

---

← [Очередь недоставленных сообщений](dead-letter-queues.md) · [Сообщения и асинхронность](README.md) · [WebSocket](websockets.md) →
