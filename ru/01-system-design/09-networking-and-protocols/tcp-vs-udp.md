[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/tcp-vs-udp.md) · [English](../../../en/01-system-design/09-networking-and-protocols/tcp-vs-udp.md) · **Русский**

# TCP и UDP (TCP vs UDP)

> Два способа передачи: один — без потерь и по порядку, другой — быстрый, но без гарантий.

## Простыми словами

TCP — заказное письмо: каждый конверт подтверждают, потерянный шлют снова. UDP — прямой эфир: не расслышали слово, ведущий не возвращается.

## Как это работает

1. TCP сначала устанавливает соединение, нумерует пакеты и пересылает потерянные.
2. UDP просто отправляет и не знает, что дошло.
3. Ожидание старого кадра замораживает звонок, поэтому видеосвязь идёт по UDP.
4. HTTP/3 работает поверх UDP (QUIC), но сам гарантирует доставку.

```mermaid
flowchart LR
T[TCP] --> T1[каждый пакет подтверждён] --> T2[сайт, оплата, файлы]
U[UDP] --> U1[отправил и дальше] --> U2[звонки, игры, DNS]
```

## Реальный сценарий

Звук видеоурока идёт через WebSocket (TCP). В слабой сети теряется один пакет, и весь звук за ним ждёт 2 секунды. С WebRTC (UDP) пропадут 20 миллисекунд, а разговор продолжится.

## Когда это нужно

- **Нужно:** вы делаете живой звук, видео или игру
- **Пока не нужно:** обычное веб-приложение: браузер выбирает сам.

## Где здесь ошибается ИИ

- Предлагает слать кадры видео через WebSocket.
- Забывает, что часть офисных сетей закрывает UDP и нужен TURN-сервер.
- Пишет поверх UDP свою систему подтверждений.

## Чек-лист

- [ ] Живое медиа идёт через WebRTC или готовый сервис
- [ ] Есть запасной путь, если UDP закрыт
- [ ] Проверено на слабой сети

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "TCP vs UDP" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list the real-time and file features, the protocol each uses and problems on weak networks
2. PLAN (wait for my approval): propose the right protocol or a managed service and a fallback for networks that block UDP
3. TEST: test on a connection with 5% packet loss and 200 ms delay and compare quality before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [TCP и UDP – Что это такое и в чем разница?](https://www.youtube.com/watch?v=yMSJKBQINAc) — Merion Academy, 5:15 (RU)
- ▶ [TCP vs UDP Comparison](https://www.youtube.com/watch?v=uwoD5YsGACg) — PowerCert Animated Videos, 4:37 (EN)

**Связанные темы:** [HTTP/2 и HTTP/3](http2-and-http3.md) · [Задержка](latency.md) · [WebSocket](../03-messaging-and-async/websockets.md)

---

← [DNS](dns.md) · [Сети и протоколы](README.md) · [HTTP/2 и HTTP/3](http2-and-http3.md) →
