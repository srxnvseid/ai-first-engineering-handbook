**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/dead-letter-queues.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/dead-letter-queues.md)

# Uğursuz mesajlar növbəsi (Dead letter queues)

> Bir neçə cəhddən sonra işlənməyən mesajların ayrıca saxlandığı yer.

## Sadə izah

Poçt ünvanı oxunmayan məktubu atmır və bütün işi də dayandırmır. Onu ayrıca qutuya qoyur, sonra bir nəfər baxır. DLQ həmin qutudur.

## Necə işləyir

1. Mesaj 3–5 dəfə uğursuz olanda DLQ-yə köçürülür.
2. Yanında səbəb saxlanır: xəta mətni, vaxt, cəhd sayı.
3. Əsas növbə digər mesajlarla davam edir.
4. Xəta düzəldiləndən sonra mesajlar yenidən göndərilir (replay).

## Real ssenari

CRM inteqrasiyası gündə 5 000 müştəri ötürür. Birinin adında gözlənilməz simvol var və işçi çökür. DLQ olmasa, bütün növbə dayanır və ya mesaj səssizcə itir. DLQ ilə 4 999-u keçir, 1-i səbəbi ilə birlikdə sizi gözləyir.

## Nə vaxt lazımdır

- **Lazımdır:** hər növbədə
- **Hələ lazım deyil:** mesaj itəndə heç nə olmur, məsələn canlı kursor mövqeyi.

## AI burada nəyi səhv edir

- DLQ yaradır, amma heç kimə xəbər vermir: orada aylarla minlərlə sifariş yatır.
- Səbəbi saxlamır.
- Xətanı düzəltmədən hamısını yenidən göndərir.

## Yoxlama siyahısı

- [ ] DLQ-də ilk mesaj görünəndə bildiriş gəlir
- [ ] Hər mesajın xəta səbəbi yazılıb
- [ ] Yenidən göndərmə üçün hazır əmr var

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Dead letter queues" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find consumers that retry forever or silently drop failed messages
2. PLAN (wait for my approval): choose the attempt limit, what is stored with a failed message, the alert and the replay tool
3. TEST: send one broken and ten valid messages, expect ten processed and one in the DLQ, then fix the bug and replay it

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Failure Handling Using a Lambda DLQ (Dead Letter Queue)](https://www.youtube.com/watch?v=nqQh2KmHiLY) — Be A Better Dev, 8:14 (EN)

**Əlaqəli mövzular:** [Mesaj növbələri](message-queues.md) · [Təkrar cəhdlər](../02-reliability-and-resilience/retries.md) · [Bildirişlər](../07-observability-and-operations/alerting.md)

---

← [Saga nümunəsi](saga-pattern.md) · [Mesajlaşma və asinxron iş](README.md) · [Webhook-lar](webhooks.md) →
