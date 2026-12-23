**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/README.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/README.md)

# Mesajlaşma və asinxron iş

> İstifadəçini gözlətmədən ağır işi arxa planda görmək və xidmətlər arasında xəbər ötürmək.

İstifadəçi düyməni basır və dərhal cavab gözləyir. Video emalı, AI hesabatı və ya 1 000 e-poçt isə dəqiqələr çəkir. Həll sadədir: "qəbul etdim" deyin, işi arxada görün, hazır olanda xəbər verin.

Burada növbələr, hadisələr, webhook-lar, canlı bağlantılar və planlı işlər var.

```mermaid
flowchart LR
A[App] -->|tapşırıq| Q[[Queue]] --> W[Worker]
W --> E[Email] & I[AI] & P[PDF]
W -. 3x fail .-> D[[DLQ]]
```

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [Mesaj növbələri](message-queues.md) | Tapşırıqların sıraya düzüldüyü və işçilərin bir-bir götürdüyü siyahı. |
| 2 | [Pub/Sub (nəşr və abunə)](pub-sub.md) | Bir hadisəni elan etmək və onunla maraqlanan hamının eşitməsi. |
| 3 | [Hadisə əsaslı arxitektura](event-driven-architecture.md) | Xidmətlərin bir-birini birbaşa çağırmaq əvəzinə hadisələrə reaksiya verməsi. |
| 4 | [Paylanmış tranzaksiyalar](distributed-transactions.md) | Bir neçə sistemdə baş verən dəyişikliyin ya hamısının, ya da heç birinin qalması. |
| 5 | [Saga nümunəsi](saga-pattern.md) | Uzun əməliyyatı kiçik addımlara bölmək və hər addım üçün geri qaytarma addımı yazmaq. |
| 6 | [Uğursuz mesajlar növbəsi](dead-letter-queues.md) | Bir neçə cəhddən sonra işlənməyən mesajların ayrıca saxlandığı yer. |
| 7 | [Webhook-lar](webhooks.md) | Başqa xidmətin hadisə baş verəndə sizin ünvana sorğu göndərməsi. |
| 8 | [WebSocket-lər](websockets.md) | Brauzer və server arasında açıq qalan, hər iki tərəfin istənilən an yaza bildiyi bağlantı. |
| 9 | [Uzun sorğulama](long-polling.md) | Serverin yeni xəbər olana qədər sorğunu açıq saxlaması. |
| 10 | [Serverdən gələn hadisələr (SSE)](server-sent-events.md) | Serverin bir açıq bağlantı ilə brauzerə ardıcıl məlumat göndərməsi. |
| 11 | [Planlı işlər (cron)](cron-jobs.md) | Müəyyən vaxtda avtomatik işə düşən tapşırıq. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### Yarımçıq qalan sifariş

Tətbiq sifarişi bazaya yazır, sonra anbara mesaj göndərir. Mesaj göndərilən anda server sönür: sifariş var, anbar isə bilmir. **Həll:** outbox, yəni mesajı sifarişlə eyni tranzaksiyada bazaya yazıb sonra göndərmək.

### Növbəni bağlayan zəhərli mesaj

Bir pozuq JSON işçini çökdürür, mesaj növbəyə qayıdır və hər şey yenidən başlayır. 200 000 mesaj yığılır. **Həll:** 3 cəhddən sonra DLQ.

### İki dəfə ödənən maaş

Cron iki serverdə eyni anda işə düşür. **Həll:** kilid və hər dövr üçün unikal açar.

---

[Əsas səhifə](../../../README.md)
