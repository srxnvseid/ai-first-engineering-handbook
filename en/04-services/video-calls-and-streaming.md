[Azərbaycanca](../../az/04-services/video-calls-and-streaming.md) · **English** · [Русский](../../ru/04-services/video-calls-and-streaming.md)

# Video calls, live streaming and chat

> These three jobs need different technology. First decide which one you need.

![P2P and SFU](../../assets/video-calls.en.svg)

| Job | Technology | Delay | Choice |
| --- | --- | --- | --- |
| Call for 2 | WebRTC P2P | < 0.3 s | Browser + TURN |
| Group call, voice AI agent | WebRTC SFU | < 0.5 s | LiveKit, Daily, Stream |
| 1 → thousands of viewers | HLS / LL-HLS | 3–20 s | Mux, Cloudflare Stream |
| Uploaded video | HLS + CDN | – | Mux, Cloudflare Stream |
| Text chat | WebSocket | < 0.2 s | Supabase Realtime, Stream Chat |

## Services

| Service | Free | Then | For whom |
| --- | --- | --- | --- |
| [LiveKit](https://livekit.com) | Build plan; open source on your server | $50 / $500 | Voice AI agents, full control |
| [Stream](https://getstream.io) | $100 video credit a month; chat 1,000 MAU | chat $399/mo (yearly) | Ready UI, fast start |
| [Daily](https://www.daily.co) | 10,000 minutes/mo | $0.004/min/person | A room from one link |
| [Agora](https://www.agora.io) | 10,000 minutes/mo | from $0.59/1,000 min | Mobile, live shows |
| [Mux](https://www.mux.com) | 100,000 minutes watched | $20+ | Video platforms, courses |
| [Cloudflare Stream](https://www.cloudflare.com/products/cloudflare-stream/) | – | $5 per 1,000 min stored, $1 watched | Simple, predictable price |
| [Cloudflare Realtime](https://developers.cloudflare.com/realtime/) | 1 000 GB | $0.05/GB | Building your own on an SFU |
| [Jitsi Meet](https://github.com/jitsi/jitsi-meet) | open source | server cost | Internal meetings, `iframe` in 5 minutes |

## A worked example

An online tutoring platform: 500 lessons a month, 2 people, 60 minutes = 500 × 2 × 60 = **60,000 participant minutes**. On Daily: (60,000 − 10,000) × $0.004 = **$200 a month**. Calls for 2 can also be P2P: then you pay only for TURN traffic, but recording and quality are your job.

## What people forget

- [ ] A TURN server: without it some users on office and mobile networks cannot connect.
- [ ] The room token is made on the server and lives briefly.
- [ ] Participants agree to recording.
- [ ] On a weak network video quality drops first and sound stays.

**Lessons:** [TCP and UDP](../01-system-design/09-networking-and-protocols/tcp-vs-udp.md) · [WebSocket](../01-system-design/03-messaging-and-async/websockets.md) · [Chat architecture](../02-architecture/reference-architectures.md)

- ▶ [WebRTC in 100 Seconds // Build a Video Chat app from Scratch](https://www.youtube.com/watch?v=WmR9IMUD_CY) — Fireship, 11:19 (EN)
- ▶ [Building LiveKit Agents with Gemini Live API](https://www.youtube.com/watch?v=tj8ggd8UvB0) — Google for Developers, 11:39 (EN)

---

[← Section](README.md) · [Home](../../README.en.md)
