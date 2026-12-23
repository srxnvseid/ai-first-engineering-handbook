[Azərbaycanca](../../../az/01-system-design/09-networking-and-protocols/p99-latency.md) · [English](../../../en/01-system-design/09-networking-and-protocols/p99-latency.md) · **Русский**

# Задержка p99 (p99 latency)

> Число, которое показывает, сколько длится самый медленный 1% запросов.

## Простыми словами

В классе 99 учеников пишут экзамен за час, один — за 5. Среднее «1 час 2 минуты» прячет проблему. p99 говорит: «кто-то мучается 5 часов».

## Как это работает

1. Запросы выстраивают по скорости.
2. p50 — середина; 95 из 100 быстрее p95; 99 быстрее p99.
3. Если страница делает 20 запросов, около 18% людей встретят хотя бы один p99.
4. Усреднять p99 серверов нельзя: объединяют гистограммы.

```mermaid
xychart-beta
title "Время ответа, мс"
x-axis ["p50", "среднее", "p95", "p99"]
y-axis "ms" 0 --> 4000
bar [90, 210, 700, 3800]
```

## Реальный сценарий

Среднее — 210 мс, все довольны. А p99 — 3,8 секунды. Кто этот 1%? Клиенты с наибольшим числом заказов: у них длинные списки. То есть самые ценные клиенты получают худший сервис.

## Когда это нужно

- **Нужно:** запросов достаточно (тысячи в день)
- **Пока не нужно:** 50 запросов в день: смотрите каждый медленный.

## Где здесь ошибается ИИ

- Показывает только среднее.
- Усредняет p99 десяти серверов.
- В нагрузочном тесте считает только успешные ответы, без таймаутов.

## Чек-лист

- [ ] На панели есть p50, p95, p99
- [ ] Известно, кто эти медленные 1%
- [ ] Запросы с таймаутом тоже считаются

## Готовый промпт для ИИ

Заполните квадратные скобки и отправьте ИИ-помощнику. Сначала прочитайте находки, потом одобряйте план.

```text
Act as a senior engineer and review "p99 latency" in my project.
Stack: [framework, database, hosting]. Traffic: [users or requests per day]. Code: [files or paste].

1. AUDIT (change nothing): find dashboards and targets that use averages, and collect p50, p95 and p99 per route and per user group
2. PLAN (wait for my approval): explain what the slowest 1% have in common (big accounts, cold starts, locks, a country) and propose one fix
3. TEST: compare p99 for the same traffic a week before and a week after

Rules: cite file and line for every finding, write "not found" instead of guessing, prefer the smallest change that fixes the problem. Reply in Russian.
```

## Дальше

**Видео**

- ▶ [Производительность в System Design: tail latency, throughput и масштабирование](https://www.youtube.com/watch?v=iyxd_wmWnVA) — Mikhail Savin | PHP Backend, 39:43 (RU)
- ▶ [Percentile Tail Latency Explained (95%, 99%) Monitor Backend performance with this metric](https://www.youtube.com/watch?v=3JdQOExKtUY) — Hussein Nasser, 6:15 (EN)

**Связанные темы:** [Хвостовая задержка](tail-latency.md) · [Метрики](../07-observability-and-operations/metrics.md) · [SLI (измеряемый показатель)](../07-observability-and-operations/slis.md) · [Задержка](latency.md)

---

← [Пропускная способность](throughput.md) · [Сети и протоколы](README.md) · [Хвостовая задержка](tail-latency.md) →
