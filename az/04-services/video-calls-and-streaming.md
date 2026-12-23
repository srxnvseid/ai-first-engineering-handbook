**Azərbaycanca** · [English](../../en/04-services/video-calls-and-streaming.md) · [Русский](../../ru/04-services/video-calls-and-streaming.md)

# Video zəng, canlı yayım və çat

> Bu üç iş fərqli texnologiya tələb edir. Əvvəl hansının lazım olduğunu müəyyən edin.

![P2P və SFU](../../assets/video-calls.az.svg)

| İş | Texnologiya | Gecikmə | Seçim |
| --- | --- | --- | --- |
| 2 nəfərlik zəng | WebRTC P2P | < 0.3 s | Brauzer + TURN |
| Qrup zəngi, səsli AI agent | WebRTC SFU | < 0.5 s | LiveKit, Daily, Stream |
| 1 → minlərlə tamaşaçı | HLS / LL-HLS | 3–20 s | Mux, Cloudflare Stream |
| Yüklənmiş video | HLS + CDN | – | Mux, Cloudflare Stream |
| Yazılı çat | WebSocket | < 0.2 s | Supabase Realtime, Stream Chat |

## Xidmətlər

| Xidmət | Pulsuz | Sonra | Kimə |
| --- | --- | --- | --- |
| [LiveKit](https://livekit.com) | Build planı; açıq kod, öz serverinizdə | $50 / $500 | Səsli AI agentlər, tam nəzarət |
| [Stream](https://getstream.io) | ayda $100 video krediti; çat 1 000 MAU | çat $399/ay (illik) | Hazır interfeys, sürətli başlanğıc |
| [Daily](https://www.daily.co) | 10 000 dəqiqə/ay | $0,004/dəqiqə/nəfər | Bir linklə otaq |
| [Agora](https://www.agora.io) | 10 000 dəqiqə/ay | $0,59/1 000 dəq-dən | Mobil, canlı yayım |
| [Mux](https://www.mux.com) | 100 000 dəqiqə baxış | $20+ | Video platforması, kurslar |
| [Cloudflare Stream](https://www.cloudflare.com/products/cloudflare-stream/) | – | 1 000 dəq saxlama $5, baxış $1 | Sadə və proqnozlaşan qiymət |
| [Cloudflare Realtime](https://developers.cloudflare.com/realtime/) | 1 000 GB | $0.05/GB | Öz SFU həllini quranlar |
| [Jitsi Meet](https://github.com/jitsi/jitsi-meet) | açıq kod | server xərci | Daxili görüşlər, `iframe` ilə 5 dəqiqəyə |

## Hesablama nümunəsi

Onlayn repetitor platforması: ayda 500 dərs, 2 nəfər, 60 dəqiqə = 500 × 2 × 60 = **60 000 iştirakçı-dəqiqə**. Daily-də (60 000 − 10 000) × $0,004 = **$200/ay**. 2 nəfərlik zəng P2P də ola bilər: onda yalnız TURN trafiki ödənilir, amma yazı və keyfiyyət nəzarəti sizin işinizdir.

## Unudulan şeylər

- [ ] TURN server: onsuz ofis və mobil şəbəkədəki istifadəçilərin bir hissəsi qoşula bilmir.
- [ ] Otağa giriş tokeni serverdə yaranır və qısa ömürlüdür.
- [ ] Yazı üçün iştirakçıların razılığı alınır.
- [ ] Zəif şəbəkədə əvvəl video keyfiyyəti düşür, səs qalır.

**Dərslər:** [TCP və UDP](../01-system-design/09-networking-and-protocols/tcp-vs-udp.md) · [WebSocket](../01-system-design/03-messaging-and-async/websockets.md) · [Çat arxitekturası](../02-architecture/reference-architectures.md)

- ▶ [WebRTC in 100 Seconds // Build a Video Chat app from Scratch](https://www.youtube.com/watch?v=WmR9IMUD_CY) — Fireship, 11:19 (EN)
- ▶ [О WebRTC просто и без магии: как устроен путь кадра в Интернете / Кирилл Роговой (Skyeng)](https://www.youtube.com/watch?v=EZQ_RA5KTc8) — Frontend Channel, 40:50 (RU)
- ▶ [Building LiveKit Agents with Gemini Live API](https://www.youtube.com/watch?v=tj8ggd8UvB0) — Google for Developers, 11:39 (EN)

---

[← Bölmə](README.md) · [Əsas səhifə](../../README.md)
