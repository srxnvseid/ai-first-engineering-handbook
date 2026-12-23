**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/websockets.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/websockets.md)

# WebSocket-lər (WebSockets)

> Brauzer və server arasında açıq qalan, hər iki tərəfin istənilən an yaza bildiyi bağlantı.

## Sadə izah

Adi sorğu məktub kimidir: yazırsınız, cavab gözləyirsiniz. WebSocket telefon zəngidir: xətt açıqdır, kim istəsə danışır.

## Necə işləyir

1. Brauzer adi sorğu ilə başlayır və bağlantını "yüksəldir" (upgrade).
2. Bağlantı açıq qalır, hər iki tərəf kiçik mesajlar göndərir.
3. Xətt qırılsa, müştəri özü yenidən qoşulmalı və itirdiyi mesajları soruşmalıdır.
4. Bir neçə server varsa, aralarında Pub/Sub lazımdır.

```mermaid
sequenceDiagram
participant A as Aysel
participant S as Server
participant B as Kamran
A->>S: qoşul (bir dəfə)
B->>S: qoşul (bir dəfə)
A->>S: Salam
S->>B: Salam
B->>S: Necəsən?
S->>A: Necəsən?
```

## Real ssenari

Dəstək çatı hər 2 saniyədən bir "yeni mesaj var?" soruşur. 5 000 istifadəçi saniyədə 2 500 boş sorğu deməkdir. WebSocket ilə 5 000 açıq xətt var və yalnız real mesaj gedir. Supabase Realtime, Cloudflare Durable Objects, Ably və Pusher bunu hazır verir.

## Nə vaxt lazımdır

- **Lazımdır:** hər iki tərəf tez-tez yazır: çat, oyun, birgə redaktə
- **Hələ lazım deyil:** məlumat yalnız serverdən gəlir: SSE daha sadədir.

## AI burada nəyi səhv edir

- Yenidən qoşulmanı və itən mesajları yazmır.
- Bağlantını adi serverless funksiyada açır, o isə bir neçə dəqiqəyə bağlanır.
- Yalnız qoşulanda icazəni yoxlayır, otağa giriş icazəsini isə yox.

## Yoxlama siyahısı

- [ ] Yenidən qoşulma və itən mesajların alınması var
- [ ] Heartbeat ölü bağlantıları bağlayır
- [ ] Hər otaq üçün icazə yoxlanır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "WebSockets" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find live features, how they reconnect, how they authenticate, and what happens with two servers
2. PLAN (wait for my approval): choose WebSocket, SSE or polling per feature, plus heartbeat, reconnect with backoff and missed message recovery
3. TEST: cut the network for 30 seconds, reconnect and check that no message is lost or doubled

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [WebSockets in 100 Seconds & Beyond with Socket.io](https://www.youtube.com/watch?v=1BfCnjr_Vjg) — Fireship, 8:31 (EN)
- ▶ [Основы WebSocket: что это и как это работает!](https://www.youtube.com/watch?v=9pjmpipo7xc) — QA Tech, 10:51 (RU)

**Əlaqəli mövzular:** [Serverdən gələn hadisələr (SSE)](server-sent-events.md) · [Uzun sorğulama](long-polling.md) · [Pub/Sub (nəşr və abunə)](pub-sub.md) · [Üfüqi miqyaslama](../01-traffic-and-scalability/horizontal-scaling.md)

---

← [Webhook-lar](webhooks.md) · [Mesajlaşma və asinxron iş](README.md) · [Uzun sorğulama](long-polling.md) →
