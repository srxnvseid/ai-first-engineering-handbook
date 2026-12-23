[Azərbaycanca](../../../az/01-system-design/01-traffic-and-scalability/cdn.md) · [English](../../../en/01-system-design/01-traffic-and-scalability/cdn.md) · **Русский**

# CDN (сеть доставки контента)

> Сеть, которая хранит копии ваших файлов по миру и отдаёт ближайшую.

## Простыми словами

Хлебозавод один, но хлеб вы берёте в магазине у дома. CDN — такой магазин для картинок и скриптов.

## Как это работает

1. DNS направляет пользователя к ближайшей точке CDN.
2. Если файл там есть, он отдаётся сразу.
3. Если нет, CDN один раз берёт его с вашего сервера и сохраняет.
4. Срок хранения задаёт `Cache-Control`.
5. CDN также гасит часть атак.

```mermaid
flowchart LR
B[Баку] --> E1[Ближайшая точка CDN]
E1 -->|есть: 15 мс| B
E1 -. нет: один раз .-> O[Origin, Frankfurt]
```

## Реальный сценарий

Сервер во Франкфурте, пользователи в Баку и Гяндже. Главная картинка 2 МБ грузится 1,5 секунды. После конвертации в WebP (180 КБ) и отдачи через CDN — 0,2 секунды. Трафик сервера падает в десять раз: картинки до него не доходят.

## Когда это нужно

- **Нужно:** любому публичному сайту: хватит бесплатного плана Cloudflare
- **Пока не нужно:** внутренней системе в сети офиса.

## Где здесь ошибается ИИ

- Ставит `public` на личную страницу, и кабинет одного пользователя может увидеть другой.
- Обновляет файл без смены имени, и люди неделями видят старый CSS.
- Кладёт большое видео в папку проекта вместо R2 или Stream.

## Чек-лист

- [ ] Картинки и скрипты приходят с CDN
- [ ] В именах файлов есть версия (hash)
- [ ] Личные страницы отдают `Cache-Control: private, no-store`

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "CDN" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): list images, fonts, scripts and video served by the app server, missing Cache-Control headers and private pages that could be cached
2. PLAN (wait for my approval): choose cache headers per file type, versioned file names and what must never be cached
3. TEST: request a file twice and expect a cache hit header, and check that a logged-in page returns private or no-store

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [What Is A CDN? How Does It Work?](https://www.youtube.com/watch?v=RI9np1LWzqw) — ByteByteGo, 4:24 (EN)

**Связанные темы:** [Кэширование на edge](edge-caching.md) · [Инвалидация кэша](cache-invalidation.md) · [Задержка](../09-networking-and-protocols/latency.md) · [DNS](../09-networking-and-protocols/dns.md)

---

← [API-шлюз](api-gateways.md) · [Трафик и масштабирование](README.md) · [Кэширование на edge](edge-caching.md) →
