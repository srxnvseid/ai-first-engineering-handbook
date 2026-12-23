**Azərbaycanca** · [English](../../en/02-architecture/systems-thinking.md) · [Русский](../../ru/02-architecture/systems-thinking.md)

# Sistemli düşüncə (Systems thinking)

> Hissələrə yox, onların arasındakı əlaqələrə, dövrələrə və gecikmələrə baxmaq.

## Sadə izah

Duşda su soyuqdur, istini açırsınız, dəyişiklik gecikir, daha çox açırsınız, sonra yanırsınız. Nə kran pisdir, nə su. Problem gecikmədədir. Proqramlar da belə davranır.

## Necə işləyir

1. **Sərhəd:** sistemə nə daxildir, nə yox?
2. **Axın:** nə hərəkət edir (sorğu, pul, məlumat) və harada yığılır?
3. **Dövrə:** nə özünü gücləndirir, nə özünü sakitləşdirir?
4. **Gecikmə:** dəyişiklikdən nəticəyə qədər nə qədər keçir?
5. **Dar yer:** hansı bir nöqtə hamını saxlayır?

```mermaid
flowchart LR
A[Cavab yavaşdır] -->|+| B[İstifadəçi yenidən basır]
B -->|+| C[Yük artır]
C -->|+| A
```

## Real ssenari

Kuryer tətbiqində çatdırılma gecikir. Komanda serveri gücləndirir, heç nə dəyişmir. Axına baxanda görünür: restoranlar sifarişi 9 dəqiqə sonra görür, çünki bildiriş səssizdir. Bir səs faylı çatdırılmanı 7 dəqiqə qısaldır. Server heç vaxt problem olmayıb.

## Nə vaxt lazımdır

- **Lazımdır:** düzəliş problemi həll etmir və ya başqa yerə keçirir
- **Hələ lazım deyil:** səbəb aydın və yerlidir, məsələn yazı səhvi.

## AI burada nəyi səhv edir

- Soruşulan hissəni düzəldir, qonşu hissəyə təsirini demir.
- Simptomu müalicə edir: timeout artırır, səbəbi axtarmır.
- Bir rəqəmi yaxşılaşdırıb başqasını pisləşdirdiyini bildirmir.

## Yoxlama siyahısı

- [ ] Sistemin bir səhifəlik sxemi var
- [ ] Dar yer adı ilə bilinir
- [ ] Hər böyük dəyişiklikdən əvvəl "bundan sonra nə olacaq?" soruşulur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Systems thinking" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the parts of the system, what flows between them and what each one waits for, then find loops where a problem makes itself bigger
2. PLAN (wait for my approval): choose one place where a small change breaks the worst loop and name the side effects
3. TEST: measure the whole user journey for a week before and after the change, not only the changed part

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Why Systems Thinking Is the Most Powerful Tech Skill](https://www.youtube.com/watch?v=hMarCPjGEuw) — Tiff In Tech, 7:22 (EN)
- ▶ [СИСТЕМНОЕ МЫШЛЕНИЕ](https://www.youtube.com/watch?v=BhbxAdzr470) — Andrii Baumeister, 33:13 (RU)

**Əlaqəli mövzular:** [Artan fasilə](../01-system-design/02-reliability-and-resilience/exponential-backoff.md) · [Əks təzyiq](../01-system-design/01-traffic-and-scalability/backpressure.md) · [Gücün hesablanması](capacity-planning.md)

---

[Arxitektura və sistemli düşüncə](README.md) · [Əvvəl tələblər](requirements-first.md) →
