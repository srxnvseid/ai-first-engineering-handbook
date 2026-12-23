[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/throughput.md) · [English](../../../en/01-system-design/09-networking-and-protocols/throughput.md) · **Русский**

# Пропускная способность (Throughput)

> Сколько работы система делает за период: запросов в секунду, токенов в минуту.

## Простыми словами

Длина дороги — это задержка, число полос — пропускная способность. Новые полосы не укорачивают дорогу, но машин проходит больше.

## Как это работает

1. Простая формула (закон Литтла): работа одновременно = запросов в секунду × время одной задачи.
2. Скорость всей системы задаёт самое узкое место.
3. При загрузке выше 70–80% очередь и задержка резко растут.
4. Пакетная обработка повышает пропускную способность, но чуть задерживает отдельную задачу.

## Реальный сценарий

ИИ-конспект занимает 20 секунд, приходит 60 документов в минуту. 1 × 20 = 20 воркеров одновременно. Команда начинает с 5, и очередь растёт на 2 700 документов в час. Расчёт занимает минуту.

## Когда это нужно

- **Нужно:** пакетная обработка, очереди, нагрузочные тесты
- **Пока не нужно:** сайт с малым числом пользователей.

## Где здесь ошибается ИИ

- Обещает «10 000 запросов в секунду» и не считает 60 соединений базы.
- Забывает лимит токенов в минуту у провайдера модели.
- Считает по средней нагрузке, а не по пику.

## Чек-лист

- [ ] Узкое место известно
- [ ] На пик есть запас минимум в 2 раза
- [ ] Лимиты внешних API записаны

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "Throughput" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find the current maximum per part (app, database, queue workers, model limits, outside APIs) and the part that fills first
2. PLAN (wait for my approval): compute needed capacity as rate x duration with a margin and propose batching or parallel work at that part only
3. TEST: raise load in steps until errors or delay grow and record the real limit

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Что такое Throughput (пропускная способность) в Jmeter и подробный разбор Aggregate Report](https://www.youtube.com/watch?v=aao3pdGb8Lg) — Vitali Brunovski | Обучение Кибербезопасности, 20:05 (RU)
- ▶ [Latency Numbers Programmer Should Know: Crash Course System Design #1](https://www.youtube.com/watch?v=FqR5vESuKe0) — ByteByteGo, 6:22 (EN)

**Связанные темы:** [Задержка](latency.md) · [Расчёт мощности](../../02-architecture/capacity-planning.md) · [Обратное давление](../01-traffic-and-scalability/backpressure.md)

---

← [Задержка](latency.md) · [Сети и протоколы](README.md) · [Задержка p99](p99-latency.md) →
