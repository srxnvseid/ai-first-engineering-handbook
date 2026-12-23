[Azərbaycanca](../../../az/01-system-design/08-security/tls.md) · [English](../../../en/01-system-design/08-security/tls.md) · **Русский**

# TLS и HTTPS

> Протокол, который шифрует разговор браузера с сервером и подтверждает, что сайт настоящий.

## Простыми словами

Открытку может прочитать и почтальон. Запечатанный конверт открывает только получатель, а печать показывает отправителя.

## Как это работает

1. Браузер получает от сервера сертификат.
2. Проверяет, что его выдал доверенный центр именно для этого домена.
3. Стороны договариваются об общем секрете, дальше всё шифруется.
4. Let's Encrypt, Cloudflare и Vercel выдают и обновляют сертификаты бесплатно.

## Реальный сценарий

Сертификат истекает в воскресенье. Все видят красный экран «Подключение не защищено», мобильное приложение не открывается. Автообновление и оповещение за 14 дней это предотвращают.

## Когда это нужно

- **Нужно:** на каждом сайте, даже на простой визитке
- **Пока не нужно:** локальная работа, которая не выходит в сеть.

## Где здесь ошибается ИИ

- Пишет `rejectUnauthorized: false`, чтобы обойти ошибку.
- Оставляет Cloudflare в режиме «Flexible»: участок до сервера открыт. Нужен «Full (strict)».
- Включает HSTS надолго без проверки.

## Чек-лист

- [ ] Сертификат обновляется сам, есть оповещение о сроке
- [ ] HTTP всегда ведёт на HTTPS
- [ ] Проверка в коде не отключена

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "TLS" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): check every domain and internal link for TLS version, certificate expiry and renewal, redirects, mixed content and disabled verification in code
2. PLAN (wait for my approval): propose automatic renewal, an expiry alert and HSTS in safe steps
3. TEST: test each domain with an outside scanner and try connecting with an old protocol, expecting refusal

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [HTTP или HTTPS – как работает и в чем разница?](https://www.youtube.com/watch?v=C9T_7D12URI) — Merion Academy, 7:10 (RU)
- ▶ [SSL, TLS, HTTPS Explained](https://www.youtube.com/watch?v=j9QmMEWmcfo) — ByteByteGo, 5:54 (EN)

**Связанные темы:** [Шифрование при передаче](encryption-in-transit.md) · [Обратный прокси](../01-traffic-and-scalability/reverse-proxies.md) · [DNS](../09-networking-and-protocols/dns.md)

---

← [JWT и ротация токенов](jwt-rotation.md) · [Безопасность](README.md) · [Шифрование хранимых данных](encryption-at-rest.md) →
