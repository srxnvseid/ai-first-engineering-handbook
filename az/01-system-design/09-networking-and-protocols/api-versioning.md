**Azərbaycanca** · [English](../../../en/01-system-design/09-networking-and-protocols/api-versioning.md) · [Русский](../../../ru/01-system-design/09-networking-and-protocols/api-versioning.md)

# API versiyaları (API versioning)

> API-ni dəyişəndə köhnə müştərilərin işləməyə davam etməsi.

## Sadə izah

Yolda yeni körpü tikilir, köhnəsi isə hamı yenisinə keçənə qədər açıq qalır. Körpünü bir gecəyə söksəniz, səhər maşınlar çaya düşər.

## Necə işləyir

1. Yeni sahə əlavə etmək təhlükəsizdir.
2. Sahəni silmək, adını və ya tipini dəyişmək sındırır, bunun üçün `/v2` açılır.
3. Köhnə versiyanın bağlanma tarixi əvvəlcədən elan olunur.
4. Kimin hansı versiyanı işlətdiyi loglarda izlənir.

## Real ssenari

Backend `phone` sahəsini `phone_number` edir, saytı da yeniləyir. Mobil tətbiqi isə istifadəçilərin 40%-i yeniləməyib: onlarda profil açılmır. Mobil tətbiqi məcburi yeniləmək olmur, ona görə hər iki sahə bir neçə ay birlikdə qalmalı idi.

## Nə vaxt lazımdır

- **Lazımdır:** mobil tətbiq, partnyor və ya açıq API var
- **Hələ lazım deyil:** sayt və API birlikdə yayımlanır.

## AI burada nəyi səhv edir

- Sahənin adını dəyişib yalnız saytı düzəldir.
- İlk gündən 3 versiya qurur.
- Köhnə versiyanı neçə nəfərin işlətdiyini yoxlamadan silir.

## Yoxlama siyahısı

- [ ] Sındıran dəyişiklik CI-da tutulur
- [ ] Mobil üçün minimum versiya qaydası var
- [ ] Bağlanma tarixi elan olunub

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "API versioning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list API consumers (web, mobile versions, partners, agents) and recent changes that could break them
2. PLAN (wait for my approval): choose a versioning style, what counts as breaking, how long old versions live and how users are warned
3. TEST: replay recorded requests of the oldest supported client against the new version and compare answers

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [API Versioning Explained - Stop Breaking Your Clients](https://www.youtube.com/watch?v=a4KIBU9UgZ4) — LearnThatStack, 6:44 (EN)

**Əlaqəli mövzular:** [Semantik versiyalama](semantic-versioning.md) · [Sxem versiyaları](../05-databases-and-data/schema-versioning.md) · [API şlüzü](../01-traffic-and-scalability/api-gateways.md)

---

← [Quyruq gecikməsi](tail-latency.md) · [Şəbəkə və protokollar](README.md) · [Semantik versiyalama](semantic-versioning.md) →
