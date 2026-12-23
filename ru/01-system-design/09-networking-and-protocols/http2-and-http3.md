[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/http2-and-http3.md) · [English](../../../en/01-system-design/09-networking-and-protocols/http2-and-http3.md) · **Русский**

# HTTP/2 и HTTP/3 (HTTP/2 and HTTP/3)

> Новые версии HTTP: браузер берёт много файлов по одному соединению без очереди.

## Простыми словами

HTTP/1.1 — одна касса: каждый ждёт предыдущего. HTTP/2 — конвейер, где товары всех едут вместе, но встал он — встали все. В HTTP/3 у каждого товара свой конвейер.

## Как это работает

1. HTTP/2 открывает много потоков в одном TCP-соединении.
2. При потере TCP-пакета ждут все потоки.
3. HTTP/3 работает на QUIC: ждёт только поток с потерей.
4. При переходе с Wi-Fi на мобильную сеть HTTP/3 сохраняет соединение.

## Реальный сценарий

Страница грузит 80 мелких картинок. HTTP/1.1 берёт их по 6 и тратит 3 секунды, HTTP/2 — 0,9. Код для этого не нужен: Cloudflare, Vercel и Netlify дают это сами.

## Когда это нужно

- **Нужно:** у вас свой сервер со старым протоколом
- **Пока не нужно:** вы за CDN: уже работает.

## Где здесь ошибается ИИ

- Советует разбивать файлы по доменам: это приём времён HTTP/1.1, теперь он замедляет.
- Рекомендует Server Push, который браузеры убрали.
- Не говорит, что HTTP/3 нужен порт UDP 443.

## Чек-лист

- [ ] В панели Network видно `h2` или `h3`
- [ ] UDP 443 открыт
- [ ] Измерено в мобильной сети

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "HTTP/2 and HTTP/3" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check which HTTP version users really get, how many requests a page makes, and old tricks such as domain splitting
2. PLAN (wait for my approval): propose turning on HTTP/3 at the CDN, removing old tricks and preloading what is critical
3. TEST: compare page load on a fast and on a weak mobile network before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [HTTP 1 Vs HTTP 2 Vs HTTP 3!](https://www.youtube.com/watch?v=UMwQjFzTQXw) — ByteByteGo, 7:37 (EN)

**Связанные темы:** [TCP и UDP](tcp-vs-udp.md) · [CDN (сеть доставки контента)](../01-traffic-and-scalability/cdn.md) · [Задержка](latency.md)

---

← [TCP и UDP](tcp-vs-udp.md) · [Сети и протоколы](README.md) · [gRPC](grpc.md) →
