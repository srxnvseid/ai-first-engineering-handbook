**Azərbaycanca** · [English](../../en/04-services/README.md) · [Русский](../../ru/04-services/README.md)

# Xidmətlər və qiymətlər

> Hansı xidməti nə üçün götürmək, nə qədər pulsuzdur və ayda, ildə neçəyə başa gəlir.

**Qiymətlər rəsmi səhifələrdən yoxlanılıb: 23 dekabr 2026.** Qiymətlər tez dəyişir. Ödəməzdən əvvəl linkə keçib yenidən baxın.

![Büdcəyə görə yığım](../../assets/stack-by-budget.az.svg)

## Ehtiyaca görə seçin

| Mənə lazımdır | Buradan başlayın | Səhifə |
| --- | --- | --- |
| Saytı yerləşdirmək | Cloudflare Pages / Workers | [Hosting](hosting.md) |
| Pulsuz ünvan (domen) | `pages.dev`, `is-a.dev` | [Pulsuz domenlər](free-domains.md) |
| Baza, giriş, fayl | Supabase | [Baza və fayllar](databases-and-storage.md) |
| E-poçt, SMS, WhatsApp | Resend, 1sms.az | [Mesajlar](email-sms-whatsapp.md) |
| Qeydiyyat və ödəniş | Supabase Auth, Epoint | [Giriş və ödəniş](auth-and-payments.md) |
| Xəta və statistika | Sentry, PostHog | [İzləmə](monitoring-and-analytics.md) |
| AI model | Claude, Gemini, OpenRouter | [AI platformaları](ai-platforms.md) |
| Saytlardan məlumat, brauzer | Firecrawl, Browserbase | [Veb məlumat](web-data-and-browsers.md) |
| Video zəng, yayım, çat | LiveKit, Stream | [Video və çat](video-calls-and-streaming.md) |

## Addım-addım təlimatlar

1. [Saytı Cloudflare-də yerləşdir və domen qoş](deploy-cloudflare.md)
2. [Domeni Vercel, Netlify, GitHub Pages-ə qoş](connect-domain.md)
3. [Faylları Cloudflare R2-də saxla](cloudflare-r2.md)
4. [Hugging Face-də demo aç](huggingface-space.md)
5. [OpenRouter-i işə sal](openrouter.md)

## Hamısı bir cədvəldə

Son yenilənmə = rəsmi JavaScript paketinin (SDK və ya CLI) sonuncu buraxılış tarixi. «İl» sütununda xüsusi illik qiymət yoxdursa, 12 aylıq cəm yazılıb.

| Xidmət | Nə üçün | Pulsuz | Ay | İl | Son yenilənmə |
| --- | --- | --- | --- | --- | --- |
| [Cloudflare Workers](https://developers.cloudflare.com/workers/platform/pricing/) | hosting, API | 100 000 sorğu/gün | $5 | $60 | 2026-12-22 |
| [Cloudflare R2](https://developers.cloudflare.com/r2/pricing/) | fayl | 10 GB, çıxış trafiki pulsuz | $0.015/GB ¹ | – | 2026-12-22 |
| [Vercel](https://vercel.com/pricing) | hosting | Hobby, şəxsi istifadə | $20 | $240 | 2026-12-22 |
| [Netlify](https://www.netlify.com/pricing/) | hosting | 300 kredit | $9 / $20 | $108 / $240 | 2026-12-21 |
| [Railway](https://railway.com/pricing) | server, baza | 30 gün üçün $5 kredit | $5 / $20 | $60 / $240 | 2026-12-19 |
| [Render](https://render.com/pricing) | server, baza | 512 MB server (yatır) | $7+ | $84+ | – |
| [Supabase](https://supabase.com/pricing) | baza, giriş, fayl | 500 MB baza, 50 000 istifadəçi | $25 | $300 | 2026-12-21 |
| [Neon](https://neon.com/pricing) | Postgres | 100 layihə, 1 GB | istifadəyə görə | – | 2026-11-27 |
| [Firebase](https://firebase.google.com/pricing) | baza, bildiriş | 50 000 oxuma/gün | istifadəyə görə | – | 2026-12-14 |
| [Convex](https://www.convex.dev/pricing) | canlı baza | 1M çağırış, 0,5 GB | $25/nəfər | $300 | 2026-12-17 |
| [InsForge](https://insforge.dev) ² | backend | bağlanır | – | – | 2026-07-31 |
| [Upstash Redis](https://upstash.com/pricing/redis) | keş, limit | 500 000 əmr/ay | $0.20/100K | – | 2026-11-24 |
| [Resend](https://resend.com/pricing) | e-poçt | 3 000/ay, 100/gün | $20 (50K) | $240 | 2026-12-23 |
| [Brevo](https://www.brevo.com/pricing/) | e-poçt marketinqi | 300/gün | $9 | $97 | 2026-12-21 |
| [Postmark](https://postmarkapp.com/pricing) | e-poçt | 100/ay | $15 (10K) | $180 | 2026-11-10 |
| [Amazon SES](https://aws.amazon.com/ses/pricing/) | çox e-poçt | – | $0.10–0.16/1K | – | 2026-12-22 |
| [1sms.az](https://1sms.az) | Azərbaycana SMS | – | 100 SMS 9,90 AZN | – | – |
| [Twilio](https://www.twilio.com/en-us/sms/pricing/az) | qlobal SMS | sınaq | Azərbaycana $0,411/SMS | – | 2026-12-16 |
| [WhatsApp API](https://developers.facebook.com/docs/whatsapp/pricing) | biznes mesajı | 1 000 servis mesajı/ay | mesaja görə | – | – |
| [Sentry](https://sentry.io/pricing/) | xətalar | 5 000 xəta/ay | $29 | $348 | 2026-12-21 |
| [PostHog](https://posthog.com/pricing) | statistika | 1M hadisə, 5 000 yazı | istifadəyə görə | – | 2026-12-23 |
| [Axiom](https://axiom.co/pricing) | loglar | 500 GB/ay | $25 | $300 | 2026-08-04 |
| [Langfuse](https://langfuse.com/pricing) | AI izləmə | 50 000 vahid/ay | $29 | $348 | 2026-09-15 |
| [Sightengine](https://sightengine.com/pricing) | şəkil yoxlama | 2 000/ay | $29 (10K) | $348 | 2018-05-28 ³ |
| [Browserbase](https://www.browserbase.com/pricing) | bulud brauzeri | 3 paralel sessiya | $20 / $99 | $240 / $1,188 | 2026-12-11 |
| [Firecrawl](https://www.firecrawl.dev/pricing) | sayt → Markdown | 1 000 kredit/ay | $16 ⁴ | $190 | 2026-12-17 |
| [Maxun](https://www.maxun.dev) | kodsuz robot | öz serverinizdə | $19 | $228 | 2026-12-13 |
| [Apify](https://apify.com/pricing) | hazır skraperlər | $5/ay | $19 | $228 | 2026-12-03 |
| [Stream Chat](https://getstream.io/chat/pricing/) | çat | 1 000 MAU | $499 | $4,788 | 2026-12-22 |
| [Stream Video](https://getstream.io/video/pricing/) | video zəng | ayda $100 kredit | istifadəyə görə | – | 2026-12-18 |
| [LiveKit](https://livekit.com/pricing) | video, səsli agent | Build planı | $50 / $500 | $600 / $6,000 | 2026-12-08 |
| [Daily](https://www.daily.co/pricing/) | video zəng | 10 000 dəqiqə | $0,004/dəq | – | 2026-12-16 |
| [Agora](https://www.agora.io/en/pricing/) | zəng, yayım | 10 000 dəqiqə | $0,59/1 000 dəq-dən | – | 2026-11-16 |
| [Mux](https://www.mux.com/pricing) | video yükləmə, yayım | 100 000 dəqiqə baxış | $20 | $240 | 2026-12-07 |
| [Clerk](https://clerk.com/pricing) | giriş | 50 000 istifadəçi | $25 | $240 | 2026-12-18 |
| [Stripe](https://stripe.com/pricing) ⁵ | ödəniş | – | 2.9% + 30¢ | – | 2026-12-17 |
| [Polar](https://polar.sh) | proqram satışı | – | 5% + 50¢ | – | 2026-12-18 |
| [Paddle](https://www.paddle.com/pricing) | proqram satışı | – | 5% + 50¢ | – | 2026-12-01 |
| [Inngest](https://www.inngest.com/pricing) | arxa plan işləri | 50 000 icra | $99 | $1,188 | 2026-12-18 |
| [Trigger.dev](https://trigger.dev/pricing) | arxa plan işləri | $5/ay | $10 / $50 | $120 / $600 | 2026-12-18 |
| [Pinecone](https://www.pinecone.io/pricing/) | vektor bazası | Starter | $20 / $50+ | $240 / $600+ | 2026-12-18 |
| [Qdrant](https://qdrant.tech/pricing/) | vektor bazası | 1 GB RAM | ölçüyə görə | – | 2026-12-21 |
| [n8n](https://n8n.io/pricing/) | avtomatlaşdırma | öz serverinizdə | €20 ⁴ | €240 | 2026-12-23 |
| [Zapier](https://zapier.com/pricing) | avtomatlaşdırma | 100 tapşırıq/ay | $19.99 ⁴ | $240 | 2026-12-10 |
| [ElevenLabs](https://elevenlabs.io/pricing) | səs | 10 000 kredit/ay | $6 / $22 | $72 / $264 | 2026-12-22 |

**Qeydlər.** ¹ R2 yaddaş qiyməti 1 yanvar 2027-dən yeni müştərilər üçün, 15 mart 2027-dən mövcudlar üçün $0,0185/GB olur. ² InsForge-un hostinqi **31 mart 2027-də bağlanır**; açıq kodunu öz serverinizdə saxlaya bilərsiniz. Yeni layihə üçün seçməyin. ³ Sightengine-in JavaScript paketi 2018-dən yenilənməyib; REST API-ni birbaşa çağırın. ⁴ Bu, illik ödənişdə aylıq qiymətdir; aylıq ödəniş bahadır. ⁵ Stripe Azərbaycanda qeydiyyatdan keçmiş şirkətlər üçün açıq deyil; [yerli variantlara](auth-and-payments.md) baxın.

## Büdcəyə görə hazır yığımlar

| Mərhələ | Yığım | Ay | İl |
| --- | --- | --- | --- |
| İdeya, ilk 100 istifadəçi | Cloudflare Pages + Supabase Free + Resend Free + Sentry Free + PostHog Free | $0 | $0 + domen |
| İlk müştərilər | + Cloudflare Workers $5 + Supabase Pro $25 | $30 | $360 |
| Böyüyən məhsul | + Vercel Pro $20 + Resend $20 + Sentry $29 | $99 | $1,188 |
| AI funksiyası ilə | + model xərci: ayda 10 000 sual ≈ $5–220 + Langfuse Free | $105–320 | $1,260–3,840 |

AI sətri model seçimindən asılıdır: sualda 3 000 giriş və 500 çıxış tokeni üçün kiçik model təxminən $5, orta model $110, güclü model $220 tutur. Hesablama qaydası [Gücün hesablanması](../02-architecture/capacity-planning.md) dərsindədir.

## Pul itirməmək üçün 5 qayda

1. Hesab açan kimi xərc limiti və bildiriş qoyun.
2. Kartı yalnız lazım olanda əlavə edin.
3. Pulsuz plan dayana bilər: Supabase Free layihəsi 1 həftə istifadəsiz qalsa, dayandırılır.
4. Məlumatı çıxara bildiyinizi əvvəlcədən yoxlayın.
5. Ayda bir dəfə fakturaya baxın, istifadə olunmayanı söndürün.

---

[Əsas səhifə](../../README.md)
