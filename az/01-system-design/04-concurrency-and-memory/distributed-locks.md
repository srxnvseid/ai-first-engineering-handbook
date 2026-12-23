**Azərbaycanca** · [English](../../../en/01-system-design/04-concurrency-and-memory/distributed-locks.md) · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/distributed-locks.md)

# Paylanmış kilidlər (Distributed locks)

> Bir neçə serverdən yalnız birinin müəyyən işi görməsini təmin edən ortaq kilid.

## Sadə izah

Ofisdə iclas otağının bir açarı var və qəbulda saxlanır. Kim açarı götürübsə, otaq onundur. Açar 30 dəqiqədən sonra keçərsiz olur ki, unudub evə aparan hamını bayırda qoymasın.

## Necə işləyir

1. Server ortaq yerdə (Redis, Postgres) kilidi "yoxdursa, yarat" əmri ilə götürür.
2. Kilidin vaxtı var: server sönsə, özü açılır.
3. Buraxanda yalnız öz işarəsinə (token) uyğun kilidi silir.
4. Uzun donma riski varsa, hər kilidə artan nömrə verilir və köhnə nömrəli yazı rədd edilir.

### Kod nümunəsi

```ts
const token = crypto.randomUUID();
// take the lock only if it is free; it opens by itself after 30 s
const ok = await redis.set("lock:invoice-run", token, { nx: true, ex: 30 });
if (!ok) return;                         // another server is already working
try {
  await createInvoices();                // still protected by unique (customer, month)
} finally {
  // delete only our own lock, never somebody else's
  await redis.eval(
    `if redis.call("get",KEYS[1])==ARGV[1] then return redis.call("del",KEYS[1]) end`,
    ["lock:invoice-run"], [token],
  );
}
```

## Real ssenari

3 serverdə hər ayın 1-i fakturalar yaradılır. Kilid olmasa, müştəri 3 faktura alır. Kilid bunu 1-ə endirir. Bazadakı `unique (customer_id, month)` isə kilid nə vaxtsa səhv işləsə də, ikinci fakturanı buraxmır.

## Nə vaxt lazımdır

- **Lazımdır:** ortaq resurs üzərində bir işçi olmalıdır
- **Hələ lazım deyil:** unikal məhdudiyyət eyni nəticəni verir: o, daha sadə və möhkəmdir.

## AI burada nəyi səhv edir

- Kilidə vaxt qoymur və server sönəndə iş həmişəlik dayanır.
- Buraxanda başqasının kilidini silir.
- Kilidi yeganə qoruma sayır, bazada məhdudiyyət qoymur.

## Yoxlama siyahısı

- [ ] Kilidin vaxtı və sahibi var
- [ ] Bazada son qoruma var
- [ ] Kilid itəndə iş təhlükəsiz dayanır

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Distributed locks" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find work that must run on one server only and every lock with no expiry, no owner token or unsafe release
2. PLAN (wait for my approval): decide whether a unique constraint is enough, or choose lock time, renewal and fencing
3. TEST: pause the holder longer than the lock time and check that its late write is refused

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [21: Distributed Locking – Systems Design Interview Questions With Ex-Google SWE](https://www.youtube.com/watch?v=Lp8oITg0MiI) — Jordan has no life, 28:13 (EN)
- ▶ [System Design - Распределенные блокировки – BACKEND разработка](https://www.youtube.com/watch?v=kSHb0APPqbs) — Владимир Балун, 9:23 (RU)

**Əlaqəli mövzular:** [Lider seçimi](leader-election.md) · [Planlı işlər (cron)](../03-messaging-and-async/cron-jobs.md) · [İdempotentlik](../02-reliability-and-resilience/idempotency.md) · [Saat fərqi](../09-networking-and-protocols/clock-skew.md)

---

← [Pessimist kilidləmə](pessimistic-locking.md) · [Paralellik və yaddaş](README.md) · [Lider seçimi](leader-election.md) →
