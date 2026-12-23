**Azərbaycanca** · [English](../../../en/01-system-design/04-concurrency-and-memory/race-conditions.md) · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/race-conditions.md)

# Yarış vəziyyəti (Race conditions)

> Nəticənin iki işdən hansının əvvəl bitməsindən asılı qalması.

## Sadə izah

Ailədə iki nəfər soyuducuya baxır: süd yoxdur. İkisi də mağazaya gedir və evdə iki süd olur. Problem baxmaqla almaq arasındakı vaxtdadır.

## Necə işləyir

1. Kod dəyəri oxuyur: "stok 1".
2. Həmin anda başqa sorğu da "1" oxuyur.
3. Hər ikisi "olar" deyib yazır.
4. Həll: yoxlama və dəyişiklik bazada bir addımda baş verir, ya da bazanın özü məhdudiyyət qoyur.

### Kod nümunəsi

```sql
-- Wrong: SELECT stock ... then UPDATE in app code (two buyers both read "1")

-- Right: check and change in one step
update products
set stock = stock - 1
where id = $1 and stock > 0
returning stock;          -- no row returned = sold out

-- And a safety net the database never forgets
alter table products add constraint stock_not_negative check (stock >= 0);
```

## Real ssenari

Tətbiqdə istifadəçinin 1 AI krediti qalıb. O, düyməni sürətlə 10 dəfə basır. Kod əvvəl balansı oxuduğu üçün 10 şəkil yaranır, balans isə −9 olur. Bir sətirlik şərtli `UPDATE` yalnız birinci sorğunu keçirir.

## Nə vaxt lazımdır

- **Lazımdır:** stok, balans, kredit, bron, kupon, istifadəçi adı
- **Hələ lazım deyil:** dəyəri yalnız bir proses dəyişir.

## AI burada nəyi səhv edir

- `if (user.credits > 0)` yazıb sonra ayrıca azaldır. Tək testdə hər şey yaşıl görünür.
- JavaScript tək axınlıdır deyə yarış olmayacağını düşünür. `await` olan yerdə növbə başqa sorğuya keçir.
- Düyməni deaktiv etməklə kifayətlənir, skript isə birbaşa API-yə yazır.

## Yoxlama siyahısı

- [ ] Pul və say dəyişən yerdə şərtli `UPDATE` var
- [ ] Bazada `CHECK` və ya `UNIQUE` var
- [ ] Paralel test yazılıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Race conditions" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find read-then-write code on stock, balance, credits, bookings, coupons and unique names
2. PLAN (wait for my approval): choose an atomic update, a constraint or a lock for each
3. TEST: fire 50 parallel requests at an item with stock 1 and expect exactly one success and stock 0

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [This is why understanding database concurrency control is important](https://www.youtube.com/watch?v=wEsPL50Uiyo) — Web Dev Cody, 9:05 (EN)
- ▶ [Data Race vs Race Condition в Go: в чём разница?](https://www.youtube.com/watch?v=WDodf7gZUuc) — balun.courses, 7:05 (RU)

**Əlaqəli mövzular:** [Optimist kilidləmə](optimistic-locking.md) · [Pessimist kilidləmə](pessimistic-locking.md) · [İdempotentlik](../02-reliability-and-resilience/idempotency.md) · [Paylanmış kilidlər](distributed-locks.md)

---

[Paralellik və yaddaş](README.md) · [Qarşılıqlı kilidlənmə](deadlocks.md) →
