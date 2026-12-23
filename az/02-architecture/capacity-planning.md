**Azərbaycanca** · [English](../../en/02-architecture/capacity-planning.md) · [Русский](../../ru/02-architecture/capacity-planning.md)

# Gücün hesablanması (Capacity planning)

> Sistemin nə qədər yük, yaddaş və pul istəyəcəyini kağız üzərində təxmin etmək.

## Sadə izah

Toya 200 qonaq gəlir. Dəqiq nə qədər yeyəcəklərini bilmirsiniz, amma "200 nəfər, hərəsi 2 tikə tort" hesabı 10 tortla 100 tort arasındakı səhvdən qoruyur.

## Necə işləyir

1. Gündəlik istifadəçini gündəlik sorğuya çevirin.
2. 86 400-ə bölün: orta sorğu.
3. Pik üçün 3–10-a vurun.
4. Yaddaşı, trafiki və AI tokenlərini eyni qayda ilə hesablayın.
5. Nəticəni planların limitləri ilə tutuşdurun: ilk nə dolur?

### Kod nümunəsi

```text
Daily users            20,000
Requests per user      30            -> 600,000 a day
Average                600,000 / 86,400 s       = 7 per second
Peak (x5)                                       = 35 per second
Database size          2 KB x 50,000 new rows   = 100 MB a day, 36 GB a year
Traffic                600,000 x 50 KB          = 30 GB a day, 900 GB a month
AI                     5,000 chats x 6,000 tokens in, 500 out a day
                       = 30M in + 2.5M out      -> at $2 / $10 per 1M: $85 a day
```

## Real ssenari

Yuxarıdakı hesab göstərir: server problem deyil (saniyədə 35 sorğunu ən kiçik server də daşıyır), AI isə gündə 85 dollar, ayda 2 550 dollardır. Deməli, vaxtı serverə yox, prompt keşinə və kiçik modelə sərf etmək lazımdır. Bu nəticə 5 dəqiqəlik hesabla alındı.

## Nə vaxt lazımdır

- **Lazımdır:** başlanğıcda, reklamdan əvvəl, qiymət planı seçəndə
- **Hələ lazım deyil:** 10 istifadəçili sınaq.

## AI burada nəyi səhv edir

- "Milyonlarla istifadəçi" üçün qurur, siz isə 200 nəfər demisiniz.
- Bayt və bit, KB və MB arasında səhv edir: hesabı addım-addım göstərməsini istəyin.
- AI token xərcini ümumiyyətlə unudur.

## Yoxlama siyahısı

- [ ] Orta və pik yük yazılıb
- [ ] İlk dolacaq limit bilinir
- [ ] Bir istifadəçinin aylıq xərci hesablanıb

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Capacity planning" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): take the user numbers and calculate average and peak requests, database growth, traffic and AI tokens per day and month, showing every step
2. PLAN (wait for my approval): compare each result with the current limits and prices of my services and mark what breaks first at 2x and 10x
3. TEST: load test the part that breaks first and compare the real limit with the estimate

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Back-Of-The-Envelope Estimation / Capacity Planning](https://www.youtube.com/watch?v=UC5xf8FbdJc) — ByteByteGo, 8:32 (EN)
- ▶ [System Design на собеседовании: ошибки, которые тебя топят](https://www.youtube.com/watch?v=MKNg7gwnUX0) — AvitoTech, 31:59 (RU)

**Əlaqəli mövzular:** [Ötürmə qabiliyyəti](../01-system-design/09-networking-and-protocols/throughput.md) · [Xərcin azaldılması](../01-system-design/10-cost-and-serverless/cost-optimization.md) · [Əvvəl tələblər](requirements-first.md) · [Şaquli miqyaslama](../01-system-design/01-traffic-and-scalability/vertical-scaling.md)

---

← [Əvvəl tələblər](requirements-first.md) · [Arxitektura və sistemli düşüncə](README.md) · [Texnologiya seçimi](choose-a-stack.md) →
