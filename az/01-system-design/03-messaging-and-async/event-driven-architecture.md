**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/event-driven-architecture.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/event-driven-architecture.md)

# Hadisə əsaslı arxitektura (Event-driven architecture)

> Xidmətlərin bir-birini birbaşa çağırmaq əvəzinə hadisələrə reaksiya verməsi.

## Sadə izah

Orkestrdə dirijor hər notu göstərir. Futbolda isə oyunçular topun hərəkətinə reaksiya verir, hər ötürmə üçün məşqçinin əmrini gözləmir. Hadisə əsaslı sistem futbola oxşayır.

## Necə işləyir

1. Xidmət öz işini görür və baş verəni elan edir: `order.created`.
2. Digərləri özlərinə lazım olanı edir.
3. Hadisə itməsin deyə əsas dəyişikliklə eyni tranzaksiyada `outbox` cədvəlinə yazılır.
4. Məlumat hər yerdə eyni anda yox, bir az sonra uyğunlaşır.

### Kod nümunəsi

```sql
-- Outbox: the order and the event are saved together or not at all
begin;
insert into orders (id, user_id, total) values ($1, $2, $3);
insert into outbox (event_type, payload)
values ('order.created', jsonb_build_object('order_id', $1, 'total', $3));
commit;
-- a small worker reads outbox, publishes the event, then marks the row as sent
```

## Real ssenari

Kurs platformasında ödəniş olanda kurs açılmalı, qəbz getməli, müəllimə pay yazılmalıdır. İlk versiyada hamısı bir funksiyadadır və qəbz xətası kursun açılmasına mane olur. Hadisələrlə hər addım ayrıca işləyir və ayrıca təkrar olunur.

## Nə vaxt lazımdır

- **Lazımdır:** ayrı komandalar və ya bir-birindən asılı olmamalı addımlar var
- **Hələ lazım deyil:** kiçik tətbiqdir: bir funksiyada görünən axın daha asan anlaşılır.

## AI burada nəyi səhv edir

- Bazaya yazıb sonra hadisə göndərir, arada sönmə halını düşünmür (outbox yoxdur).
- Hər şeyi hadisəyə çevirir və "bu niyə baş verdi?" sualına heç kim cavab tapmır.
- Hadisənin quruluşunu dəyişəndə köhnə abunəçiləri sındırır.

## Yoxlama siyahısı

- [ ] Vacib hadisələr outbox ilə gedir
- [ ] Hər hadisənin sahibi və versiyası var
- [ ] Bir sifarişin bütün yolunu ID ilə izləmək olur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Event-driven architecture" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): map which modules call each other, find writes that are followed by a publish outside the transaction, and events with no owner or version
2. PLAN (wait for my approval): choose the few events worth having, their schema, the outbox and how to trace a flow
3. TEST: stop the broker, create an order, start it again and expect the event to arrive once processed

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is Event-Driven Architecture (EDA)?](https://www.youtube.com/watch?v=o2HJCGcYwoU) — IBM Technology, 12:10 (EN)
- ▶ [Что такое СОБЫТИЙНО-ОРИЕНТИРОВАННАЯ АРХИТЕКТУРА за 9 минут](https://www.youtube.com/watch?v=3kHm30RS4CQ) — Listen IT, 9:23 (RU)

**Əlaqəli mövzular:** [Pub/Sub (nəşr və abunə)](pub-sub.md) · [Saga nümunəsi](saga-pattern.md) · [Son nəticədə uyğunluq](../05-databases-and-data/eventual-consistency.md) · [Paylanmış izləmə](../07-observability-and-operations/distributed-tracing.md)

---

← [Pub/Sub (nəşr və abunə)](pub-sub.md) · [Mesajlaşma və asinxron iş](README.md) · [Paylanmış tranzaksiyalar](distributed-transactions.md) →
