**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/distributed-transactions.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/distributed-transactions.md)

# Paylanmış tranzaksiyalar (Distributed transactions)

> Bir neçə sistemdə baş verən dəyişikliyin ya hamısının, ya da heç birinin qalması.

## Sadə izah

Mənzil alqısında pul və açar eyni anda dəyişməlidir. Pulu verib açarı ala bilməsəniz, fəlakətdir. Bir otaqda notarius bunu asan edir (bir baza). İki şəhərdə isə çətindir (iki sistem).

## Necə işləyir

1. Bir bazanın içində `BEGIN … COMMIT` bunu özü edir.
2. İki fərqli sistemdə, məsələn baza və ödəniş xidmətində, ümumi `COMMIT` yoxdur.
3. İki fazalı commit (2PC) mövcuddur, amma yavaşdır və bir tərəf sönəndə hamı gözləyir.
4. Praktikada outbox və saga seçilir.

## Real ssenari

Bron saytı otağı "tutuldu" edir, sonra kartdan pul çəkir. Ödəniş rədd olunur, otaq isə tutulmuş qalır və 3 gün boş durur. Həll: otaq 15 dəqiqəlik "gözləmədə" qalır, ödəniş təsdiqlənməsə, avtomatik azad olur.

## Nə vaxt lazımdır

- **Lazımdır:** əməliyyat pul, stok və ya bron kimi iki sistemi dəyişir
- **Hələ lazım deyil:** hər şey bir Postgres bazasındadır: adi tranzaksiya kifayətdir.

## AI burada nəyi səhv edir

- Tranzaksiyanın içində xarici API çağırır və bazanı saniyələrlə kilidləyir.
- İkinci addımın uğursuz olduğu halı yazmır.
- Problemi yaradan mikroservis bölgüsünü sual altına almır.

## Yoxlama siyahısı

- [ ] Hər addımın uğursuzluğunda nə olacağı yazılıb
- [ ] Tranzaksiya içində xarici sorğu yoxdur
- [ ] Asılı qalan qeydlər üçün təmizləyici iş var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Distributed transactions" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find operations that change two systems (database + payment, database + storage, two services) and what remains if the second step fails
2. PLAN (wait for my approval): choose for each: keep it in one database, outbox, or saga with undo steps
3. TEST: fail the second step on purpose and check that the final state is correct or repaired automatically

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Distributed Transactions are Hard (How Two-Phase Commit works)](https://www.youtube.com/watch?v=eltn4x788UM) — Hussein Nasser, 16:24 (EN)
- ▶ [О распределённых транзакциях / Владимир Комаров (СберТех)](https://www.youtube.com/watch?v=EqOUdxZAtmk) — HighLoad Channel, 51:08 (RU)

**Əlaqəli mövzular:** [Saga nümunəsi](saga-pattern.md) · [İdempotentlik](../02-reliability-and-resilience/idempotency.md) · [Son nəticədə uyğunluq](../05-databases-and-data/eventual-consistency.md) · [Hadisə əsaslı arxitektura](event-driven-architecture.md)

---

← [Hadisə əsaslı arxitektura](event-driven-architecture.md) · [Mesajlaşma və asinxron iş](README.md) · [Saga nümunəsi](saga-pattern.md) →
