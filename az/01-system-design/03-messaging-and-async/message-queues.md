**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/message-queues.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/message-queues.md)

# Mesaj növbələri (Message queues)

> Tapşırıqların sıraya düzüldüyü və işçilərin bir-bir götürdüyü siyahı.

## Sadə izah

Restoranda ofisiant sifarişi vərəqə yazıb mətbəxə asır. Özü yanınızda dayanıb yeməyin bişməsini gözləmir. Aşpaz vərəqləri sıra ilə götürür. Növbə həmin vərəq lövhəsidir.

## Necə işləyir

1. Tətbiq tapşırığı növbəyə yazır və dərhal `202 Accepted` qaytarır.
2. İşçi tapşırığı götürür, bitirəndə təsdiqləyir (ack).
3. İşçi yarıda sönsə, təsdiq gəlmir və tapşırıq başqasına verilir.
4. Yəni eyni tapşırıq iki dəfə gələ bilər: iş idempotent olmalıdır.

```mermaid
flowchart LR
U[Yükləmə] --> A[API: 202]
A --> Q[[Queue]]
Q --> W1[Worker 1]
Q --> W2[Worker 2]
W1 & W2 --> D[(Nəticə)]
```

### Kod nümunəsi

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

## Real ssenari

İstifadəçi 80 səhifəlik müqaviləni yükləyir, AI xülasəsi 90 saniyə çəkir. Sorğunun içində görüləndə server 60 saniyədə kəsir və istifadəçi xəta görür. Növbə ilə sayt 100 ms-ə "qəbul olundu" deyir, hazır olanda bildiriş gəlir.

## Nə vaxt lazımdır

- **Lazımdır:** iş 2–3 saniyədən uzun çəkir və ya yük dalğalıdır
- **Hələ lazım deyil:** nəticə istifadəçiyə elə indi lazımdır və iş sürətlidir.

## AI burada nəyi səhv edir

- Mesajın iki dəfə gələ biləcəyini nəzərə almır.
- Növbəyə bütün faylı qoyur, ID əvəzinə.
- Kiçik layihəyə Kafka təklif edir: Postgres cədvəli, Cloudflare Queues və ya Inngest kifayətdir.

## Yoxlama siyahısı

- [ ] Eyni mesaj iki dəfə işlənəndə zərər yoxdur
- [ ] Mesajda faylın özü yox, ID-si var
- [ ] Növbənin uzunluğu izlənir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Message queues" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find slow work done inside user requests (email, AI, files, reports) and existing queue consumers that are not safe to run twice
2. PLAN (wait for my approval): choose the queue, message shape, retry count, visibility time and how the user sees progress
3. TEST: kill a worker in the middle of a job and expect it to finish once on another worker

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is a MESSAGE QUEUE and Where is it used?](https://www.youtube.com/watch?v=oUJbuFMyBDk) — Gaurav Sen, 9:59 (EN)
- ▶ [Микросервисы на пальцах. Брокеры, Kafka, RabbitMq, EventSourcing.](https://www.youtube.com/watch?v=lEGFm474LKI) — Максим Иглин | Backend, 12:32 (RU)

**Əlaqəli mövzular:** [Uğursuz mesajlar növbəsi](dead-letter-queues.md) · [İdempotentlik](../02-reliability-and-resilience/idempotency.md) · [Əks təzyiq](../01-traffic-and-scalability/backpressure.md) · [Pub/Sub (nəşr və abunə)](pub-sub.md)

---

[Mesajlaşma və asinxron iş](README.md) · [Pub/Sub (nəşr və abunə)](pub-sub.md) →
