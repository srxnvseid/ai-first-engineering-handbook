**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/webhooks.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/webhooks.md)

# Webhook-lar (Webhooks)

> Başqa xidmətin hadisə baş verəndə sizin ünvana sorğu göndərməsi.

## Sadə izah

Kuryerə saatda bir "çatdı?" deyə zəng etmirsiniz. Nömrənizi verirsiniz, çatanda özü zəng edir. Webhook həmin zəngdir.

## Necə işləyir

1. Xidmətə ünvan verirsiniz, məsələn `/webhooks/payment`.
2. Hadisə olanda o, imzalı `POST` göndərir.
3. Siz imzanı yoxlayır, hadisə ID-sini yazır və dərhal `200` qaytarırsınız.
4. `200` almasa, xidmət yenidən göndərir, yəni eyni hadisə bir neçə dəfə gələ bilər.

```mermaid
sequenceDiagram
participant P as Ödəniş xidməti
participant S as Serveriniz
P->>S: POST /webhooks (signature)
S->>S: imzanı yoxla, ID-ni yaz
S-->>P: 200
S->>S: işi arxada gör
```

### Kod nümunəsi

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

## Real ssenari

Ödəniş səhifəsindən sonra müştəri "uğurlu" səhifəsinə qayıdır və siz sifarişi həmin səhifədə açırsınız. Kimsə ünvanı əl ilə yazıb pulsuz sifariş alır. Düzgün yol: sifarişi yalnız imzası yoxlanmış webhook təsdiqləyir.

## Nə vaxt lazımdır

- **Lazımdır:** ödəniş, GitHub, WhatsApp, formalar: kənar hadisəni dərhal bilmək lazımdır
- **Hələ lazım deyil:** xidmətin webhook-u yoxdursa: müntəzəm soruşun (polling).

## AI burada nəyi səhv edir

- İmzanı yoxlamır və ünvanı bilən hər kəs "ödənildi" deyə bilər.
- Gövdəni `JSON.parse` edib sonra imzalayır: imza uyğun gəlmir.
- Bütün işi cavabdan əvvəl görür, vaxt bitir və hadisə təkrar gəlir.

## Yoxlama siyahısı

- [ ] İmza xam gövdə üzərində yoxlanır
- [ ] Hadisə ID-si unikaldır
- [ ] İtən hadisələr üçün gündəlik müqayisə var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Webhooks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list webhook endpoints and check signature verification on the raw body, duplicate handling, response time and logging
2. PLAN (wait for my approval): propose verify, store, answer 200, then process in the background, plus a daily check against the provider
3. TEST: send a valid, a forged and a repeated event and expect 200, 401 and no second effect

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Top 3 Things You Should Know About Webhooks!](https://www.youtube.com/watch?v=x_jjhcDrISk) — ByteByteGo, 3:55 (EN)
- ▶ [Что такое Webhook и чем отличается от API?](https://www.youtube.com/watch?v=KhuZdeuF6kw) — Merion Academy, 4:07 (RU)

**Əlaqəli mövzular:** [İdempotentlik](../02-reliability-and-resilience/idempotency.md) · [Mesaj növbələri](message-queues.md) · [Təkrar cəhdlər](../02-reliability-and-resilience/retries.md) · [Açarların idarəsi](../08-security/secrets-management.md)

---

← [Uğursuz mesajlar növbəsi](dead-letter-queues.md) · [Mesajlaşma və asinxron iş](README.md) · [WebSocket-lər](websockets.md) →
