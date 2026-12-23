**Azərbaycanca** · [English](../../en/02-architecture/requirements-first.md) · [Русский](../../ru/02-architecture/requirements-first.md)

# Əvvəl tələblər (Requirements first)

> Kod yazmazdan əvvəl nəyin, kimin üçün və hansı hədlərlə qurulduğunu bir səhifədə yazmaq.

## Sadə izah

Ustaya "mənə ev tik" deyirsiniz. O tikir: gözəl, iki mərtəbəli. Siz isə pilləkən qalxa bilməyən ananız üçün istəyirdiniz. AI də belə ustadır: çox sürətli tikir, soruşmadığını özündən uydurur.

## Necə işləyir

1. **Nə etməlidir** (funksional): rezerv et, ləğv et.
2. **Nə olmamalıdır:** ikili rezerv, nömrənin sızması. AI-a ən çox bu kömək edir.
3. **Rəqəmlər:** istifadəçi, pik, sürət, büdcə.
4. **Sonra:** indi qurulmayacaqların siyahısı.
5. **Hazır sayılır:** əl ilə yoxlana bilən bir cümlə.

### Kod nümunəsi

```text
PRODUCT   Booking for beauty salons in Baku
USERS     40 salons, about 6,000 clients, peak Friday 18:00
MUST      book, cancel, SMS reminder, salon calendar
MUST NOT  double booking, client phone visible to other clients
NUMBERS   300 bookings a day, answer under 1 s, 99.5% uptime, budget $50 a month
LATER     online payment, reviews, loyalty points
DONE WHEN a salon owner books, moves and cancels a visit without help
```

## Real ssenari

"Rezervasiya sistemi qur" yazılır. AI ödəniş, bonus və 5 rol əlavə edir, amma eyni saata iki müştəri yazıla bilir. Yuxarıdakı 7 sətirlik qeydlə isə ilk versiya kiçik olur və ən vacib qayda ("ikili rezerv olmasın") ilk gündən bazada qorunur.

## Nə vaxt lazımdır

- **Lazımdır:** yeni layihə və ya böyük funksiya
- **Hələ lazım deyil:** bir saatlıq sınaq: onda birbaşa qurub atın.

## AI burada nəyi səhv edir

- Boşluğu özü doldurur və bunu demir. "Fərziyyələrini siyahı et" yazın.
- "Sonra" siyahısındakıları da qurur.
- Rəqəmsiz "sürətli və miqyaslana bilən" yazır.

## Yoxlama siyahısı

- [ ] Bir səhifəlik qeyd var
- [ ] "Olmamalıdır" bölməsi doludur
- [ ] Hər tələbi əl ilə yoxlamaq olur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Requirements first" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): read the idea and code and list what is unclear, contradictory or assumed, grouped as users, must, must not, numbers and later
2. PLAN (wait for my approval): write a one-page requirements note with measurable numbers and ask me only the questions that change the design
3. TEST: turn every "must" and "must not" into one check a person can do by hand

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Əlaqəli mövzular:** [Gücün hesablanması](capacity-planning.md) · [Texnologiya seçimi](choose-a-stack.md) · [SLO (hədəf səviyyə)](../01-system-design/07-observability-and-operations/slos.md)

---

← [Sistemli düşüncə](systems-thinking.md) · [Arxitektura və sistemli düşüncə](README.md) · [Gücün hesablanması](capacity-planning.md) →
