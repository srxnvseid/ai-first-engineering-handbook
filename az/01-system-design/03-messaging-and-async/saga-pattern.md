**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/saga-pattern.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/saga-pattern.md)

# Saga nümunəsi (Saga pattern)

> Uzun əməliyyatı kiçik addımlara bölmək və hər addım üçün geri qaytarma addımı yazmaq.

## Sadə izah

Səyahət planlayırsınız: bilet, otel, maşın. Maşın tapılmır. Zamanı geri çevirə bilmirsiniz, amma oteli ləğv edib bileti qaytara bilərsiniz. Saga bu ləğv addımlarının siyahısıdır.

## Necə işləyir

1. Hər addım öz sistemində yadda saxlanır.
2. Addım uğursuz olanda əvvəlkilər üçün əks əməliyyat işləyir: ödəniş → geri qaytarma.
3. **Orkestrasiya:** bir idarəçi addımları çağırır (izləmək asandır). **Xoreoqrafiya:** xidmətlər hadisələrə reaksiya verir.
4. Geri qaytarıla bilməyən addım (e-poçt, SMS) ən sona qoyulur.

```mermaid
flowchart LR
A[Otaq] --> B[Ödəniş] --> C[Transfer]
C -. xəta .-> D[Pulu qaytar] --> E[Otağı azad et]
```

## Real ssenari

AI agent səfər sifariş edir: uçuş alınır, otel tapılmır. Saga olmasa, müştərinin əlində lazımsız bilet qalır. Saga ilə agent bileti ləğv edir və istifadəçiyə "tarix dəyişək?" sualını verir. Inngest, Trigger.dev və Temporal bu vəziyyətləri sizin üçün saxlayır.

## Nə vaxt lazımdır

- **Lazımdır:** əməliyyat bir neçə xidmətdən keçir və dəqiqələr, günlər çəkir
- **Hələ lazım deyil:** hər şey bir bazadadır.

## AI burada nəyi səhv edir

- Geri qaytarma addımının da uğursuz ola biləcəyini unudur.
- Vəziyyəti yaddaşda saxlayır, server sönəndə saga yarıda qalır.
- Müştəriyə "hazırdır" mesajını son addımdan əvvəl göndərir.

## Yoxlama siyahısı

- [ ] Hər addımın əksi var və idempotentdir
- [ ] Vəziyyət bazada saxlanır
- [ ] İlişib qalan saga üçün bildiriş var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Saga pattern" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): describe each multi-step flow and its undo step, and mark steps that cannot be undone
2. PLAN (wait for my approval): choose orchestration or events, the state table, timeouts and the order that puts irreversible steps last
3. TEST: fail each step in turn and check the final state after compensation

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Saga Pattern – Distributed Transactions – Microservices](https://www.youtube.com/watch?v=d2z78guUR4g) — ByteMonk, 17:18 (EN)

**Əlaqəli mövzular:** [Paylanmış tranzaksiyalar](distributed-transactions.md) · [İdempotentlik](../02-reliability-and-resilience/idempotency.md) · [Hadisə əsaslı arxitektura](event-driven-architecture.md) · [AI agentlər](../../03-ai-systems/agents.md)

---

← [Paylanmış tranzaksiyalar](distributed-transactions.md) · [Mesajlaşma və asinxron iş](README.md) · [Uğursuz mesajlar növbəsi](dead-letter-queues.md) →
