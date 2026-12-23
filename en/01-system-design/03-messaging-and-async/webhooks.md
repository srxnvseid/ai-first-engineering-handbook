[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/webhooks.md) · **English** · [Русский](../../../ru/01-system-design/03-messaging-and-async/webhooks.md)

# Webhooks

> Another service calls your address when something happens.

## In plain words

You do not phone the courier every hour to ask "has it arrived?" You leave your number and they call when it does. A webhook is that call.

## How it works

1. You give the service an address, such as `/webhooks/payment`.
2. When something happens it sends a signed `POST`.
3. You check the signature, save the event ID and return `200` at once.
4. With no `200` it sends again, so the same event can arrive several times.

```mermaid
sequenceDiagram
participant P as Payment service
participant S as Your server
P->>S: POST /webhooks (signature)
S->>S: check signature, save ID
S-->>P: 200
S->>S: do the work later
```

### Code example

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

## Real scenario

After paying, the customer returns to a "success" page and you open the order there. Someone types that address by hand and gets a free order. The right way: only a webhook with a checked signature confirms the order.

## When you need it

- **You need it:** for payments, GitHub, WhatsApp, forms: you must know about an outside event at once
- **Not yet:** the service has no webhooks: ask it regularly (polling).

## What AI gets wrong here

- It skips the signature check, so anyone who knows the address can say "paid".
- It runs `JSON.parse` first and signs the result: the signature will not match.
- It does all the work before answering, times out, and the event comes again.

## Checklist

- [ ] The signature is checked on the raw body
- [ ] The event ID is unique
- [ ] A daily comparison catches lost events

## Ready prompt for your AI

Fill in the square brackets and send it to your AI assistant. Read the findings first, then approve the plan.

```text
Act as a senior engineer and review "Webhooks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list webhook endpoints and check signature verification on the raw body, duplicate handling, response time and logging
2. PLAN (wait for my approval): propose verify, store, answer 200, then process in the background, plus a daily check against the provider
3. TEST: send a valid, a forged and a repeated event and expect 200, 401 and no second effect

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in English.
```

## Keep going

**Video**

- ▶ [Top 3 Things You Should Know About Webhooks!](https://www.youtube.com/watch?v=x_jjhcDrISk) — ByteByteGo, 3:55 (EN)

**Related topics:** [Idempotency](../02-reliability-and-resilience/idempotency.md) · [Message queues](message-queues.md) · [Retries](../02-reliability-and-resilience/retries.md) · [Secrets management](../08-security/secrets-management.md)

---

← [Dead letter queues](dead-letter-queues.md) · [Messaging and async](README.md) · [WebSockets](websockets.md) →
