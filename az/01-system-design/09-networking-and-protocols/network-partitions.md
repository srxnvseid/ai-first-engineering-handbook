**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/network-partitions.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/network-partitions.md)

# Şəbəkə bölünməsi (Network partitions)

> Serverlər işləyir, amma bir-birini görmür.

## Sadə izah

İki mətbəx eyni restoranın sifarişini alır, aralarındakı telefon kəsilib. Hərə o birinin bağlandığını düşünür və ikisi də eyni sifarişi hazırlayır.

## Necə işləyir

1. Kabel, konfiqurasiya və ya bulud xətası əlaqəni kəsir.
2. Hər tərəf digərini "sönüb" sayır.
3. İki tərəf də yazmağa davam etsə, məlumat iki versiyaya ayrılır (split brain).
4. Çoxluq qaydası bunun qarşısını alır: az olan tərəf yazmağı dayandırır.

## Real ssenari

2 baza serveri var, əlaqə 90 saniyə kəsilir. İkisi də özünü "əsas" elan edir, hərəsi 200 sifariş qəbul edir. Əlaqə bərpa olunanda eyni nömrəli fərqli sifarişlər var və onları əl ilə ayırmaq iki gün çəkir. Üçüncü "şahid" server bunu mümkünsüz edərdi.

## Nə vaxt lazımdır

- **Lazımdır:** bir neçə server və ya region yazır
- **Hələ lazım deyil:** idarə olunan tək baza.

## AI burada nəyi səhv edir

- "Cavab yoxdur" halını "server sönüb" kimi qəbul edir.
- Cüt sayda server qurur.
- Birləşəndən sonra ziddiyyətin necə həll olunacağını yazmır.

## Yoxlama siyahısı

- [ ] Çoxluq (quorum) tələb olunur
- [ ] Əlaqə kəsiləndə hər hissənin davranışı bilinir
- [ ] Birləşmə sınanıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Network partitions" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list pairs of components that must talk and what each does when it cannot reach the other for 1 second, 1 minute and 1 hour
2. PLAN (wait for my approval): choose for each: refuse, serve old data or queue, and how data is reconciled
3. TEST: cut one link in staging, write on both sides, reconnect and look for lost or doubled records

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Network Partitions & Split-Brain Explained for Beginners](https://www.youtube.com/watch?v=Z1c1DihLX1k) — CodeLucky, 5:57 (EN)

**Əlaqəli mövzular:** [CAP teoremi](../05-databases-and-data/cap-theorem.md) · [Lider seçimi](../04-concurrency-and-memory/leader-election.md) · [Ehtiyata keçid](../02-reliability-and-resilience/failover.md)

---

← [gRPC](grpc.md) · [Şəbəkə və protokollar](README.md) · [Saat fərqi](clock-skew.md) →
