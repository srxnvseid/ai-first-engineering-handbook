**Azərbaycanca** · [English](../../../en/01-system-design/03-messaging-and-async/long-polling.md) · [Русский](../../../ru/01-system-design/03-messaging-and-async/long-polling.md)

# Uzun sorğulama (Long polling)

> Serverin yeni xəbər olana qədər sorğunu açıq saxlaması.

## Sadə izah

Mağazadan "çörək gəldi?" soruşursunuz. Satıcı "yox" deyib göndərmir, "bir dəqiqə gözləyin, gələn kimi deyim" deyir. Gəlməsə, bir dəqiqədən sonra yenidən soruşursunuz.

## Necə işləyir

1. Brauzer sorğu göndərir.
2. Yenilik yoxdursa, server cavabı 20–30 saniyə saxlayır.
3. Yenilik olanda və ya vaxt bitəndə cavab verir.
4. Brauzer dərhal yeni sorğu açır.

## Real ssenari

Köhnə korporativ şəbəkə WebSocket-i bloklayır, istifadəçilərə isə sifariş statusu lazımdır. Uzun sorğulama adi HTTP ilə işləyir və xəbər saniyənin içində çatır. Telegram botları da `getUpdates` ilə məhz belə işləyir.

## Nə vaxt lazımdır

- **Lazımdır:** WebSocket və SSE işləmir və ya bot serverinizin açıq ünvanı yoxdur
- **Hələ lazım deyil:** yenilik gec-gec olur: 30–60 saniyəlik adi sorğulama kifayətdir.

## AI burada nəyi səhv edir

- Serverin gözləmə vaxtını proksinin limitindən uzun qoyur və hər sorğu xəta ilə bitir.
- Sorğular arasında gələn mesajı itirir, çünki son mesajın nömrəsini göndərmir.
- Hər açıq sorğu üçün baza bağlantısı saxlayır.

## Yoxlama siyahısı

- [ ] Gözləmə proksi limitindən qısadır
- [ ] Sorğuda son alınan mesajın nömrəsi var
- [ ] Boş cavabdan sonra da dərhal yenidən qoşulur

## AI üçün hazır prompt

Kvadrat mötərizələri doldurun və AI köməkçinizə göndərin. Əvvəl tapıntıları oxuyun, sonra plana icazə verin.

```text
Act as a senior engineer and review "Long polling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find repeated short polling, its interval and the share of empty answers
2. PLAN (wait for my approval): compare plain polling, long polling, SSE and WebSocket by users, freshness and hosting limits
3. TEST: measure requests per minute and delivery delay before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Azerbaijani.
```

## Davam et

**Video**

- ▶ [Long Polling vs SSE vs WebSockets vs QUIC – Simply Explained](https://www.youtube.com/watch?v=3Ud6Ds2abO8) — TechPrep, 10:42 (EN)

**Əlaqəli mövzular:** [WebSocket-lər](websockets.md) · [Serverdən gələn hadisələr (SSE)](server-sent-events.md) · [Vaxt limiti](../02-reliability-and-resilience/timeouts.md)

---

← [WebSocket-lər](websockets.md) · [Mesajlaşma və asinxron iş](README.md) · [Serverdən gələn hadisələr (SSE)](server-sent-events.md) →
