[Azərbaycanca](../../az/04-services/video-calls-and-streaming.md) · [English](../../en/04-services/video-calls-and-streaming.md) · **Русский**

# Видеозвонки, трансляции и чат

> Эти три задачи требуют разных технологий. Сначала решите, что именно нужно.

![P2P и SFU](../../assets/video-calls.ru.svg)

| Задача | Технология | Задержка | Выбор |
| --- | --- | --- | --- |
| Звонок на двоих | WebRTC P2P | < 0.3 s | Браузер + TURN |
| Группа, голосовой ИИ-агент | WebRTC SFU | < 0.5 s | LiveKit, Daily, Stream |
| 1 → тысячи зрителей | HLS / LL-HLS | 3–20 s | Mux, Cloudflare Stream |
| Загруженное видео | HLS + CDN | – | Mux, Cloudflare Stream |
| Текстовый чат | WebSocket | < 0.2 s | Supabase Realtime, Stream Chat |

## Сервисы

| Сервис | Бесплатно | Дальше | Кому |
| --- | --- | --- | --- |
| [LiveKit](https://livekit.com) | План Build; открытый код на своём сервере | $50 / $500 | Голосовые агенты, полный контроль |
| [Stream](https://getstream.io) | $100 на видео в месяц; чат 1 000 MAU | чат $399/мес (за год) | Готовый интерфейс, быстрый старт |
| [Daily](https://www.daily.co) | 10 000 минут/мес | $0,004/мин/чел. | Комната по одной ссылке |
| [Agora](https://www.agora.io) | 10 000 минут/мес | от $0,59/1 000 мин | Мобильные, эфиры |
| [Mux](https://www.mux.com) | 100 000 минут просмотра | $20+ | Видеоплатформы, курсы |
| [Cloudflare Stream](https://www.cloudflare.com/products/cloudflare-stream/) | – | 1 000 мин хранения $5, просмотра $1 | Простая и понятная цена |
| [Cloudflare Realtime](https://developers.cloudflare.com/realtime/) | 1 000 GB | $0.05/GB | Свой продукт поверх SFU |
| [Jitsi Meet](https://github.com/jitsi/jitsi-meet) | открытый код | цена сервера | Внутренние встречи, `iframe` за 5 минут |

## Пример расчёта

Платформа репетиторов: 500 уроков в месяц, 2 человека, 60 минут = 500 × 2 × 60 = **60 000 участнико-минут**. В Daily: (60 000 − 10 000) × $0,004 = **$200 в месяц**. Звонок на двоих может быть и P2P: тогда платите только за трафик TURN, но запись и качество — ваша работа.

## О чём забывают

- [ ] TURN-сервер: без него часть людей из офисных и мобильных сетей не подключится.
- [ ] Токен комнаты создаёт сервер, и живёт он недолго.
- [ ] Участники согласны на запись.
- [ ] В слабой сети сначала падает видео, звук остаётся.

**Уроки:** [TCP и UDP](../01-system-design/09-networking-and-protocols/tcp-vs-udp.md) · [WebSocket](../01-system-design/03-messaging-and-async/websockets.md) · [Архитектура чата](../02-architecture/reference-architectures.md)

- ▶ [О WebRTC просто и без магии: как устроен путь кадра в Интернете / Кирилл Роговой (Skyeng)](https://www.youtube.com/watch?v=EZQ_RA5KTc8) — Frontend Channel, 40:50 (RU)
- ▶ [WebRTC in 100 Seconds // Build a Video Chat app from Scratch](https://www.youtube.com/watch?v=WmR9IMUD_CY) — Fireship, 11:19 (EN)
- ▶ [Building LiveKit Agents with Gemini Live API](https://www.youtube.com/watch?v=tj8ggd8UvB0) — Google for Developers, 11:39 (EN)

---

[← Раздел](README.md) · [Главная](../../README.ru.md)
