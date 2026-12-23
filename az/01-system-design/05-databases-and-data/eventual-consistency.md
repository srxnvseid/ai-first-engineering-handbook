**Azərbaycanca** · [English](../../../en/01-system-design/05-databases-and-data/eventual-consistency.md) · [Русский](../../../ru/01-system-design/05-databases-and-data/eventual-consistency.md)

# Son nəticədə uyğunluq (Eventual consistency)

> Surətlərin dərhal yox, bir az sonra eyniləşməsi.

## Sadə izah

Dostunuzun toyu barədə hamı eyni dəqiqədə xəbər tutmur. Axşama qədər isə hamı bilir. Arada kimsə köhnə məlumatla danışa bilər.

## Necə işləyir

1. Yazı bir yerə düşür və dərhal təsdiqlənir.
2. Dəyişiklik digər surətlərə yayılır: keş, axtarış indeksi, replika.
3. Arada fərqli cavablar mümkündür.
4. Tətbiq bunu bilməli və istifadəçiyə düzgün göstərməlidir.

## Real ssenari

Satıcı yeni elan əlavə edir, axtarışda isə görmür, çünki indeks 5 saniyədən bir yenilənir. O, elanı ikinci dəfə əlavə edir. Həll texniki deyil: "Elan yayımlandı, axtarışda bir dəqiqəyə görünəcək" yazmaq və onu öz siyahısında dərhal göstərmək.

## Nə vaxt lazımdır

- **Lazımdır:** saylar, lentlər, axtarış, statistika
- **Hələ lazım deyil:** balans, son ədəd, giriş icazəsi.

## AI burada nəyi səhv edir

- Yazandan dərhal sonra oxuyub köhnə dəyər alır və bunu xəta sayır.
- Gecikmənin nə qədər ola biləcəyini demir.
- İtən hadisəni düzəldən təmir işi yazmır, surət həmişəlik fərqli qalır.

## Yoxlama siyahısı

- [ ] Hər surət üçün icazəli gecikmə yazılıb
- [ ] İstifadəçi öz dəyişikliyini dərhal görür
- [ ] Gecəlik uyğunlaşdırma işi var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Eventual consistency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list places where data is copied (cache, replica, search index, counters, other services) and how long each can be behind
2. PLAN (wait for my approval): set an allowed delay for each, a way to show it honestly, and a repair job
3. TEST: delay each copy on purpose and check that nothing breaks and that it catches up

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [What is Eventual Consistency? – System Design](https://www.youtube.com/watch?v=rpqsSkTIdAw) — the roadmap, 5:04 (EN)

**Əlaqəli mövzular:** [CAP teoremi](cap-theorem.md) · [Oxuma replikaları](read-replicas.md) · [Keşin yenilənməsi](../01-traffic-and-scalability/cache-invalidation.md) · [Hadisə əsaslı arxitektura](../03-messaging-and-async/event-driven-architecture.md)

---

← [CAP teoremi](cap-theorem.md) · [Verilənlər bazası](README.md) · [Baza miqrasiyaları](database-migrations.md) →
