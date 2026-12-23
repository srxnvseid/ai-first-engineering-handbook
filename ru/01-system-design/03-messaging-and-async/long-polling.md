[Azərbaycanca](../../../az/01-system-design/03-messaging-and-async/long-polling.md) · [English](../../../en/01-system-design/03-messaging-and-async/long-polling.md) · **Русский**

# Длинный опрос (Long polling)

> Сервер держит запрос открытым, пока не появятся новости.

## Простыми словами

Вы спрашиваете в магазине: «Хлеб привезли?» Продавец не говорит «нет», а просит: «Подождите минуту, скажу, как привезут». Не привезли — через минуту спрашиваете снова.

## Как это работает

1. Браузер отправляет запрос.
2. Новостей нет — сервер держит ответ 20–30 секунд.
3. Отвечает, когда новость появилась или время вышло.
4. Браузер сразу открывает новый запрос.

## Реальный сценарий

Старая корпоративная сеть блокирует WebSocket, а людям нужен статус заказа. Длинный опрос работает по обычному HTTP, и новость приходит за секунду. Именно так Telegram-боты получают сообщения через `getUpdates`.

## Когда это нужно

- **Нужно:** WebSocket и SSE не работают или у бота нет публичного адреса
- **Пока не нужно:** новости редкие: хватит обычного опроса раз в 30–60 секунд.

## Где здесь ошибается ИИ

- Сервер ждёт дольше, чем разрешает прокси, и каждый запрос кончается ошибкой.
- Теряет сообщения между запросами, потому что не передаёт номер последнего.
- Держит соединение с базой на каждый открытый запрос.

## Чек-лист

- [ ] Ожидание короче лимита прокси
- [ ] В запросе есть номер последнего сообщения
- [ ] Переподключается сразу даже после пустого ответа

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Long polling" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find repeated short polling, its interval and the share of empty answers
2. PLAN (wait for my approval): compare plain polling, long polling, SSE and WebSocket by users, freshness and hosting limits
3. TEST: measure requests per minute and delivery delay before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Long Polling vs SSE vs WebSockets vs QUIC – Simply Explained](https://www.youtube.com/watch?v=3Ud6Ds2abO8) — TechPrep, 10:42 (EN)

**Связанные темы:** [WebSocket](websockets.md) · [События от сервера (SSE)](server-sent-events.md) · [Таймауты](../02-reliability-and-resilience/timeouts.md)

---

← [WebSocket](websockets.md) · [Сообщения и асинхронность](README.md) · [События от сервера (SSE)](server-sent-events.md) →
