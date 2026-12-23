**Azərbaycanca** · [English](../../../en/01-system-design/04-concurrency-and-memory/README.md) · [Русский](../../../ru/01-system-design/04-concurrency-and-memory/README.md)

# Paralellik və yaddaş

> Eyni anda baş verən işlərin bir-birini pozmaması və yaddaşın dolmaması.

Kompüterinizdə tək sınayanda hər şey işləyir. İki istifadəçi eyni saniyədə eyni düyməni basanda isə son məhsul iki dəfə satılır. Belə xətalar testdə görünmür, canlıda pul aparır.

Bu bölmə iki sualı həll edir: "eyni anda iki nəfər dəyişsə nə olar?" və "proqram bir həftə işləsə, yaddaşı dolarmı?"

```mermaid
sequenceDiagram
participant A as Alıcı A
participant D as Stok: 1
participant B as Alıcı B
A->>D: oxu: 1 var
B->>D: oxu: 1 var
A->>D: satıldı
B->>D: satıldı (!)
```

## Dərslər

| # | Dərs | Nə haqqındadır |
| --- | --- | --- |
| 1 | [Yarış vəziyyəti](race-conditions.md) | Nəticənin iki işdən hansının əvvəl bitməsindən asılı qalması. |
| 2 | [Qarşılıqlı kilidlənmə](deadlocks.md) | İki işin bir-birini gözləyib heç vaxt bitməməsi. |
| 3 | [Axın təhlükəsizliyi](thread-safety.md) | Kodun bir neçə sorğu və ya axın tərəfindən eyni anda işlədiləndə düzgün qalması. |
| 4 | [Yaddaş sızması](memory-leaks.md) | Proqramın artıq lazım olmayan yaddaşı buraxmaması və getdikcə şişməsi. |
| 5 | [Zibil yığımı (GC)](garbage-collection.md) | Proqramın istifadə olunmayan obyektləri avtomatik tapıb yaddaşı boşaltması. |
| 6 | [Optimist kilidləmə](optimistic-locking.md) | Kilid qoymadan dəyişmək, amma yazanda "bu arada kimsə dəyişibmi?" deyə yoxlamaq. |
| 7 | [Pessimist kilidləmə](pessimistic-locking.md) | Sətri dəyişməzdən əvvəl kilidləmək ki, başqaları gözləsin. |
| 8 | [Paylanmış kilidlər](distributed-locks.md) | Bir neçə serverdən yalnız birinin müəyyən işi görməsini təmin edən ortaq kilid. |
| 9 | [Lider seçimi](leader-election.md) | Bir neçə eyni server arasından işi idarə edən birini seçmək və o sönəndə yenisini seçmək. |

## Real hadisə modelləri

Bunlar tədris üçün ümumiləşdirilmiş ssenarilərdir, rəqəmlər nümunədir.

### Olmayan malın satışı

500 ədədlik məhsul üçün 1 420 sifariş qəbul olunur, çünki kod əvvəl stoku oxuyur, sonra azaldır. **Həll:** oxumadan, şərtlə bir sorğuda azaltmaq.

### Vaxtı bitmiş kilid

Proses kilidi götürür, 20 saniyə donur, kilid başqasına keçir, birinci oyanıb köhnə məlumatı yazır. **Həll:** artan nömrə (fencing token) və köhnə nömrənin rəddi.

### Hər gün yenidən başlayan server

Hər qoşulmada dinləyici əlavə olunur, silinmir. Yaddaş gündə 1 GB artır. **Həll:** bağlantı bitəndə hər şeyi təmizləmək.

---

[Əsas səhifə](../../../README.md)
