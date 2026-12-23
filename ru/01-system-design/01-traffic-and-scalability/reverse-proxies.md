[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/reverse-proxies.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/reverse-proxies.md) · **Русский**

# Обратный прокси (Reverse proxies)

> Посредник перед серверами, который первым принимает все запросы.

## Простыми словами

Как стойка ресепшн в компании: гость не идёт сразу в кабинет бухгалтера. Ресепшн проверяет, кто он, и направляет в нужную комнату. Гость не знает, сколько комнат внутри.

## Как это работает

1. Браузер подключается только к прокси, порты приложения закрыты от интернета.
2. Прокси управляет HTTPS-сертификатом и расшифровывает трафик.
3. Передаёт запрос по URL: `/api` — в API, остальное — на сайт.
4. По пути может сжимать, ограничивать размер и время, кэшировать.

```mermaid
flowchart LR
B[Browser] -->|HTTPS 443| N[Reverse proxy]
N -->|/| W[Web :3000]
N -->|/api| A[API :4000]
N -->|/files| F[Storage]
```

### Пример кода

```text
# Caddyfile: HTTPS certificates are issued and renewed automatically
example.az {
  encode zstd gzip
  handle /api/* {
    reverse_proxy localhost:4000
  }
  handle {
    reverse_proxy localhost:3000
  }
}
```

## Реальный сценарий

На одном сервере Hetzner работают сайт, API и админка, каждый на своём порту. Все порты открыты, и бот находит админку. Ставят Caddy: наружу остаётся только 443, у админки отдельный домен и вход, сертификаты обновляются сами.

## Когда это нужно

- **Нужно:** на своём сервере (VPS) работает несколько сервисов
- **Пока не нужно:** сайт на Vercel, Cloudflare Pages или Netlify: прокси там уже есть.

## Где здесь ошибается ИИ

- Не учитывает реальный IP за прокси, и все пользователи выглядят как один.
- Слепо доверяет `X-Forwarded-For`, хотя этот заголовок может написать кто угодно.
- Забывает лимит размера, и файл на 5 ГБ заполняет сервер.

## Чек-лист

- [ ] Снаружи открыты только 80 и 443
- [ ] HTTP перенаправляется на HTTPS
- [ ] В логах реальный IP пользователя
- [ ] Заданы лимиты размера и времени запроса

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Reverse proxies" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find app ports open to the internet, missing HTTPS redirect, wrong client IP handling (X-Forwarded-For) and missing body size limits
2. PLAN (wait for my approval): propose one proxy config with TLS, timeouts, compression and size limits
3. TEST: check that only 80 and 443 answer from outside and that the app logs the real client IP

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Proxy vs Reverse Proxy (Real-world Examples)](https://www.youtube.com/watch?v=4NB0NDtOwIQ) — ByteByteGo, 5:17 (EN)

**Связанные темы:** [Балансировка нагрузки](load-balancing.md) · [TLS и HTTPS](../08-security/tls.md) · [API-шлюз](api-gateways.md) · [CDN (сеть доставки контента)](cdn.md)

---

← [Балансировка нагрузки](load-balancing.md) · [Трафик и масштабирование](README.md) · [API-шлюз](api-gateways.md) →
