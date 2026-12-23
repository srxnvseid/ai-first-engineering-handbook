**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/clock-skew.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/clock-skew.md)

# Saat fərqi (Clock skew)

> Kompüterlərin saatlarının bir-birindən fərqli olması və bunun yaratdığı səhvlər.

## Sadə izah

İki dostun saatı 5 dəqiqə fərqlidir. "Kim əvvəl gəldi?" sualına hərə öz saatı ilə cavab versə, mübahisə bitməz.

## Necə işləyir

1. Hər maşının saatı bir az sürüşür, NTP onu düzəldir, amma tam yox.
2. İstifadəçinin telefonunda saat tamam səhv ola bilər.
3. Sıra vacibdirsə, saata yox, nömrəyə (`id`, `version`) güvənin.
4. Vaxt UTC-də saxlanır, ekranda istifadəçinin vaxtına çevrilir.

### Kod nümunəsi

```sql
-- one clock for everybody: the database writes the time, in UTC
create table messages (
  id         bigint generated always as identity primary key,  -- order comes from here
  body       text not null,
  created_at timestamptz not null default now()
);
```

## Real ssenari

Endirim "31 dekabr 23:59-a qədər"dir və yoxlama telefonda aparılır. İstifadəçilər saatı geri çəkib yanvarda da endirim alır. Yoxlama serverdə, Bakı vaxtı ilə (`Asia/Baku`) aparılmalıdır.

## Nə vaxt lazımdır

- **Lazımdır:** bir neçə cihaz və ya server vaxt yazır
- **Hələ lazım deyil:** vaxt yalnız göstərmək üçündür.

## AI burada nəyi səhv edir

- `Date.now()` ilə hadisələrin sırasını müəyyən edir.
- `timestamp` (qurşaqsız) istifadə edir, `timestamptz` əvəzinə.
- Kod işləmə müddətini divar saatı ilə ölçür: saat geri çəkilsə, mənfi rəqəm alınır.

## Yoxlama siyahısı

- [ ] Vaxtı server və ya baza yazır
- [ ] Bütün sütunlar `timestamptz`-dir
- [ ] Token yoxlamasında kiçik tolerantlıq var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Clock skew" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find logic that compares times from different machines or from the user's device (ordering, expiry, discounts, tokens, locks) and columns without a time zone
2. PLAN (wait for my approval): propose server or database time in UTC, version numbers for order and a small tolerance for tokens
3. TEST: shift one machine's clock by five minutes in a test environment and check order, expiry and login

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Clock Synchronisation – Distributed Systems – Lec-49 – Bhanu Priya](https://www.youtube.com/watch?v=aiJTAqu4gxs) — Education 4u, 7:34 (EN)

**Əlaqəli mövzular:** [Optimist kilidləmə](../04-concurrency-and-memory/optimistic-locking.md) · [Paylanmış kilidlər](../04-concurrency-and-memory/distributed-locks.md) · [JWT və token yenilənməsi](../08-security/jwt-rotation.md)

---

← [Şəbəkə bölünməsi](network-partitions.md) · [Şəbəkə və protokollar](README.md) · [Gecikmə](latency.md) →
