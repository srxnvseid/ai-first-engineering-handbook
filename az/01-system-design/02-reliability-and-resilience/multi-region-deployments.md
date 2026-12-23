**Azərbaycanca** · [English](../../../en/01-system-design/02-reliability-and-resilience/multi-region-deployments.md) · [Русский](../../../ru/01-system-design/02-reliability-and-resilience/multi-region-deployments.md)

# Çoxregionlu yerləşdirmə (Multi-region deployments)

> Sistemi bir neçə coğrafi bölgədə işlətmək: sürət, dözümlülük və ya qanun üçün.

## Sadə izah

Bakıda bir filialınız var, Gəncədən gələn müştəri 4 saat yol gedir. Gəncədə də filial açırsınız. Yol qısalır, amma indi iki anbarın qalığı uyğun gəlməlidir.

## Necə işləyir

1. **Aktiv-passiv:** bir region işləyir, digəri ehtiyatdadır.
2. **Aktiv-aktiv:** hər ikisi işləyir, yazıların uyğunlaşdırılması çətinləşir.
3. DNS və ya anycast istifadəçini yaxın regiona yönəldir.
4. Məlumat qitələr arasında onlarla-yüzlərlə millisaniyəyə çatır.

```mermaid
flowchart LR
U1[Bakı] --> EU[EU region]
U2[Nyu-York] --> US[US region]
EU <-->|replication, 90 ms| US
```

## Real ssenari

Startap "qlobal olaq" deyib tətbiqi 3 regiona qoyur, baza isə Frankfurtda qalır. ABŞ serveri hər səhifə üçün Frankfurta 6 sorğu göndərir və sayt əvvəlkindən yavaşlayır. Statik hissəni CDN-ə vermək və bir region saxlamaq həm sürətli, həm 3 dəfə ucuz idi.

## Nə vaxt lazımdır

- **Lazımdır:** istifadəçilər bir neçə qitədədir və ya bir regionun dayanması qəbul edilməzdir
- **Hələ lazım deyil:** istifadəçilərin çoxu bir regiondadır: bir region + CDN götürün.

## AI burada nəyi səhv edir

- Tətbiqi çoxaldır, bazanın harada olduğunu nəzərə almır.
- Aktiv-aktiv təklif edir, iki regionda eyni sətir dəyişəndə nə olacağını demir.
- Regionlararası trafikin pulunu hesablamır.

## Yoxlama siyahısı

- [ ] Bazanın harada olduğu və kimin yazdığı aydındır
- [ ] Regionlararası trafikin qiyməti hesablanıb
- [ ] Bir regionun itməsi sınaqdan keçib

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Multi-region deployments" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): measure where users are, latency per region, and which data must stay in a given country
2. PLAN (wait for my approval): compare one region plus CDN, read replicas abroad, and full multi-region by cost and complexity
3. TEST: simulate losing one region and record what still works and which writes are lost or in conflict

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [This is why you need multi region deployments](https://www.youtube.com/watch?v=A4qFcKt0Fgo) — Web Dev Cody, 6:42 (EN)
- ▶ [Архитектура распределенных систем](https://www.youtube.com/watch?v=VoDGD_-d-Sg) — Yandex for Developers, 2:34:36 (RU)

**Əlaqəli mövzular:** [Replikasiya](../05-databases-and-data/replication.md) · [CAP teoremi](../05-databases-and-data/cap-theorem.md) · [Gecikmə](../09-networking-and-protocols/latency.md) · [Ehtiyata keçid](failover.md)

---

← [Xaos mühəndisliyi](chaos-engineering.md) · [Etibarlılıq və dözümlülük](README.md)
