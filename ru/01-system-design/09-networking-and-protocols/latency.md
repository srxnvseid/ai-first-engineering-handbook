[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/latency.md) · [English](../../../en/01-system-design/09-networking-and-protocols/latency.md) · **Русский**

# Задержка (Latency)

> Время от отправки запроса до получения ответа.

## Простыми словами

Из Баку в Гянджу 4 часа на машине. Размер машины этого не изменит. Чтобы было быстрее, нужно быть ближе или ездить реже.

## Как это работает

1. Время складывается: дорога + очередь + работа + обратная дорога.
2. Примерные цифры: память 0,0001 мс; SSD 0,1 мс; тот же дата-центр 0,5 мс; Баку–Франкфурт около 60–80 мс; Баку–США 150 мс+.
3. Самый большой выигрыш обычно даёт меньшее число поездок.
4. До 100 мс кажется мгновенным, после 1 секунды внимание уходит.

## Реальный сценарий

Страница открывается 1,4 секунды, хотя каждый запрос — 70 мс. Причина: 18 запросов идут подряд. Объединили в один API — одна поездка, и страница открывается за 150 мс на том же сервере.

## Когда это нужно

- **Нужно:** пользователь ждёт
- **Пока не нужно:** отчёт работает ночью.

## Где здесь ошибается ИИ

- Экономит микросекунды в коде и не видит 15 запросов к далёкой базе.
- Пишет независимые `await` подряд вместо `Promise.all`.
- Измеряет на своём компьютере, где сети нет.

## Чек-лист

- [ ] Известно время главного действия по частям
- [ ] Сервер и база в одном регионе
- [ ] Измерено оттуда, где живут пользователи

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Latency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): break one slow user action into steps (DNS, connection, server, each query, outside calls, download, rendering) with measured times
2. PLAN (wait for my approval): propose the three changes with the largest gain, preferring fewer or parallel round trips and closer data
3. TEST: measure the same action from the same place before and after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Производительность в System Design: tail latency, throughput и масштабирование](https://www.youtube.com/watch?v=iyxd_wmWnVA) — Mikhail Savin | PHP Backend, 39:43 (RU)
- ▶ [Latency vs Throughput – System Design Essentials](https://www.youtube.com/watch?v=84ZLMbHefJI) — Be A Better Dev, 20:51 (EN)

**Связанные темы:** [Пропускная способность](throughput.md) · [Задержка p99](p99-latency.md) · [CDN (сеть доставки контента)](../01-traffic-and-scalability/cdn.md) · [Оптимизация запросов](../05-databases-and-data/query-optimization.md)

---

← [Расхождение часов](clock-skew.md) · [Сети и протоколы](README.md) · [Пропускная способность](throughput.md) →
