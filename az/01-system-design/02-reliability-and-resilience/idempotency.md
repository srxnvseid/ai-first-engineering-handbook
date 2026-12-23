**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/idempotency.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/idempotency.md)

# İdempotentlik (Idempotency)

> Eyni əməliyyat bir neçə dəfə göndərilsə də, nəticənin bir dəfəlik olması.

## Sadə izah

Liftin düyməsini beş dəfə basırsınız, lift bir dəfə gəlir. "Hesaba 10 manat əlavə et" isə belə deyil: beş dəfə bassanız, 50 manat olar. İdempotentlik ikinci düyməni birinciyə çevirir.

## Necə işləyir

1. Müştəri hər cəhd üçün unikal açar yaradır, məsələn UUID.
2. Server açarı unikal sütunda saxlayır.
3. Eyni açar ikinci dəfə gələndə əməliyyat icra olunmur, əvvəlki cavab qaytarılır.
4. Ödəniş xidmətinin öz açar sahəsi varsa, onu da ötürün.

```mermaid
sequenceDiagram
participant C as Client
participant S as Server
C->>S: POST /pay (key: a1b2)
S-->>C: cavab itdi
C->>S: POST /pay (key: a1b2)
S-->>C: köhnə nəticə, ikinci ödəniş yoxdur
```

### Kod nümunəsi

```sql
create table payments (
  id              bigint generated always as identity primary key,
  idempotency_key text not null unique,
  order_id        bigint not null,
  amount          numeric(12,2) not null
);

-- the second identical request inserts nothing and returns no row
insert into payments (idempotency_key, order_id, amount)
values ($1, $2, $3)
on conflict (idempotency_key) do nothing
returning id;
```

## Real ssenari

Müştəri metroda 80 AZN-lik sifarişi ödəyir, internet kəsilir. Tətbiq "xəta" göstərir, o yenidən basır. Açar olmasa, iki ödəniş və əsəbi zəng. Açar olsa, server ikinci sorğunu tanıyır və "artıq ödənilib" cavabını verir.

## Nə vaxt lazımdır

- **Lazımdır:** ödəniş, sifariş, bonus, e-poçt və webhook qəbulunda
- **Hələ lazım deyil:** yalnız oxuyan sorğularda: onlar onsuz da idempotentdir.

## AI burada nəyi səhv edir

- Əvvəl `SELECT` ilə yoxlayır, sonra `INSERT` edir. İki paralel sorğu yoxlamadan birlikdə keçir. Unikal məhdudiyyət lazımdır.
- Açarı hər düymə basışında yenidən yaradır, ona görə təkrarı tanımır.
- Webhook-ların bir neçə dəfə gələ biləcəyini nəzərə almır.

## Yoxlama siyahısı

- [ ] Bazada unikal məhdudiyyət var
- [ ] Açar cəhdin əvvəlində yaradılır və təkrarda dəyişmir
- [ ] Paralel iki sorğu bir nəticə verir

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Idempotency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find every action that must not happen twice (payment, order, email, credit, webhook) and what stops a duplicate today
2. PLAN (wait for my approval): choose where the key is created, the unique constraint, what is stored and for how long
3. TEST: send the same request twice in parallel and once more later, and expect one row, one charge and the same answer

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Build a robust Payments service using Idempotency Keys](https://www.youtube.com/watch?v=m6DtqSb1BDM) — Arpit Bhayani, 16:36 (EN)
- ▶ [Алексей Окружко, Идемпотентность: что, где и как?](https://www.youtube.com/watch?v=E288VJrptkE) — Kolesa Group, 23:24 (RU)

**Əlaqəli mövzular:** [Təkrar cəhdlər](retries.md) · [Webhook-lar](../03-messaging-and-async/webhooks.md) · [Mesaj növbələri](../03-messaging-and-async/message-queues.md) · [Yarış vəziyyəti](../04-concurrency-and-memory/race-conditions.md)

---

← [Artan fasilə](exponential-backoff.md) · [Etibarlılıq və dözümlülük](README.md) · [Sağlamlıq yoxlaması](health-checks.md) →
