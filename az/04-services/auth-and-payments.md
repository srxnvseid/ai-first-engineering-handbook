**Azərbaycanca** · [English](../../en/04-services/auth-and-payments.md) · [Русский](../../ru/04-services/auth-and-payments.md)

# Giriş (auth) və ödəniş

> Bu ikisini heç vaxt sıfırdan yazmayın. Hazır, yoxlanmış həll götürün.

## Giriş

| Həll | Qiymət | Nə vaxt |
| --- | --- | --- |
| [Supabase Auth](https://supabase.com/auth) | 50 000 istifadəçi pulsuz, Pro-da 100 000 | Baza onsuz da Supabase-dədir |
| [Clerk](https://clerk.com) | 50 000 istifadəçi pulsuz; Pro $25/ay və ya illik $20/ay | Hazır gözəl ekranlar, komandalar (B2B) |
| [Better Auth](https://github.com/better-auth/better-auth) | pulsuz, açıq kod | Məlumat öz bazanızda qalsın |
| [Firebase Auth](https://firebase.google.com/docs/auth) | 50 000 istifadəçi pulsuz | Mobil tətbiq |

**Google ilə giriş:** [Google Cloud Console](https://console.cloud.google.com/auth/clients) → OAuth client → qaytarma ünvanını auth xidmətinin panelindən köçürün. Yalnız `email` və `profile` istəyin.

## Ödəniş

```mermaid
flowchart TB
  A{ Şirkət haradadır? } -->|Azərbaycan| B{ Kimə satırsınız? }
  A -->|Stripe olan ölkə| S[Stripe]
  B -->|Yerli müştəri, AZN| E[Epoint və ya bank ekvayrinqi]
  B -->|Dünyaya proqram| P[Paddle / Polar]
```

| Xidmət | Komissiya | Xüsusiyyət |
| --- | --- | --- |
| [Epoint](https://epoint.az) | müqavilə ilə | Yerli kartlar, Apple Pay, Google Pay, təkrarlanan ödəniş, bölünən ödəniş, QR və link, API |
| [Stripe](https://stripe.com) | 2.9% + 30¢ | Ən yaxşı sənədlər, amma Azərbaycan və Gürcüstan siyahıda yoxdur |
| [Paddle](https://www.paddle.com) | 5% + 50¢ | Satıcı odur (merchant of record): vergini özü hesablayır |
| [Polar](https://polar.sh) | 5% + 50¢ | Eyni model, proqramçılar üçün |

Qeydiyyatdan əvvəl ölkənizin və ödəniş alma üsulunun dəstəkləndiyini yazılı soruşun. Vergi məsələsini mühasiblə dəqiqləşdirin.

### Qızıl qayda

Ödənişin alındığını **brauzer yox, webhook** deyir. İstifadəçi "uğurlu" səhifəsinə ünvanı əl ilə yazıb da düşə bilər.

- [ ] Webhook imzası yoxlanılır. → [Webhook](../01-system-design/03-messaging-and-async/webhooks.md)
- [ ] Eyni hadisə iki dəfə gəlsə, sifariş bir dəfə açılır. → [İdempotentlik](../01-system-design/02-reliability-and-resilience/idempotency.md)
- [ ] Məbləğ serverdə hesablanır, qəpiklə tam ədəd saxlanır.
- [ ] Kart nömrəsi heç vaxt sizin serverdən keçmir.

- ▶ [How to add Stripe payments to ANY Next.js 14 App! (Easy Tutorial for Beginners)](https://www.youtube.com/watch?v=fgbEwVWlpsI) — Sonny Sangha, 26:19 (EN)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
