**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/cap-theorem.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/cap-theorem.md)

# CAP teoremi (CAP theorem)

> Serverlər arasında əlaqə kəsiləndə ya düzgünlüyü, ya da əlçatanlığı seçmək məcburiyyəti.

## Sadə izah

İki filial eyni hesabla işləyir, telefon xətti kəsilib. Müştəri 500 manat istəyir. Ya "əlaqə yoxdur, verə bilmərik" deyirsiniz (düzgünlük), ya da verib sonra uyğunlaşdırırsınız (əlçatanlıq). Üçüncü yol yoxdur.

## Necə işləyir

1. **C (consistency):** hamı ən son dəyəri görür.
2. **A (availability):** hər sorğuya cavab verilir.
3. **P (partition tolerance):** şəbəkə kəsiləndə də sistem işləyir.
4. Şəbəkə nə vaxtsa kəsiləcək, ona görə seçim əslində C və A arasındadır və hər məlumat növü üçün ayrıca edilir.

```mermaid
flowchart TB
N{ Serverlər arasında əlaqə kəsildi } --> C[CP: xəta ver, səhv məlumat vermə]
N --> A[AP: cavab ver, bəlkə köhnə]
```

## Real ssenari

Onlayn mağazada şəbəkə kəsilir. Məhsulun bəyənmə sayı köhnə göstərilə bilər (AP). Son ədədin satışı isə ya dəqiq olmalı, ya da "bir az sonra cəhd edin" deməlidir (CP). Bir tətbiqdə hər iki seçim var.

## Nə vaxt lazımdır

- **Lazımdır:** bir neçə server və ya region məlumat yazır
- **Hələ lazım deyil:** bir Postgres bazanız var: seçim sizin yerinizə edilib.

## AI burada nəyi səhv edir

- Bütün sistem üçün bir hərf seçir.
- "CA sistem" təklif edir, sanki şəbəkə heç vaxt kəsilmir.
- NoSQL-i həmişə AP, SQL-i həmişə CP sayır.

## Yoxlama siyahısı

- [ ] Pul və stok üçün seçim yazılıb
- [ ] Köhnə ola bilən məlumatlar bilinir
- [ ] İstifadəçi əlaqə kəsiləndə aydın mesaj görür

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "CAP theorem" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the main data types and what the app does today when servers cannot see each other
2. PLAN (wait for my approval): decide for each: refuse the action or accept it and reconcile later
3. TEST: block the link between two nodes and check that each type behaves as decided

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [CAP Theorem Simplified](https://www.youtube.com/watch?v=BHqjEjzAicA) — ByteByteGo, 5:33 (EN)
- ▶ [Что такое CAP-теорема?](https://www.youtube.com/watch?v=7eyQPk9xylY) — #fullstackguy - Обучение IT-профессии, 16:47 (RU)

**Əlaqəli mövzular:** [Son nəticədə uyğunluq](eventual-consistency.md) · [Şəbəkə bölünməsi](../09-networking-and-protocols/network-partitions.md) · [Replikasiya](replication.md)

---

← [Replikasiya](replication.md) · [Verilənlər bazası](README.md) · [Son nəticədə uyğunluq](eventual-consistency.md) →
